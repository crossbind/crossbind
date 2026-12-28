class_name Debris extends Node3D
# Shows what the physics core moves. Everything of one kind is one draw.

const BULLETS := 32
const DOTS := 1400
const CRUMBS := 6000
const EVERYWHERE := AABB(Vector3(-12, -4, -14), Vector3(24, 14, 24))
const SHADERS := {
	wall = preload("res://shaders/concrete.gdshader"), pillar = preload("res://shaders/concrete.gdshader"),
	pane = preload("res://shaders/glass.gdshader"), vase = preload("res://shaders/ceramic.gdshader"),
}

var core: RefCounted
var stats := {}
var model := Node3D.new() # the same level, small, on the table
var _lab: Lab
var _meshes := {}
var _pieces: ImageTexture
var _model_pieces: ImageTexture
var _chips: ImageTexture
var _shown: Array[MeshInstance3D] = []
var _bullets: MultiMeshInstance3D
var _model_bullets: MultiMeshInstance3D
var _dots: MultiMeshInstance3D
var _crumbs: MultiMeshInstance3D


func _init(lab: Lab) -> void:
	_lab = lab
	core = ClassDB.instantiate("Demolition")
	if core == null:
		push_error("Build the game's C++ for this machine first: pnpm run build:editor")
		return
	for structure: String in SHADERS:
		core.load_structure(structure, FileAccess.get_file_as_bytes("res://assets/%s.tfs" % structure))
		var mesh := ArrayMesh.new()
		mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, core.mesh_arrays(structure))
		mesh.custom_aabb = EVERYWHERE
		_meshes[structure] = mesh
	_bullets = _many(_lab.prop_mesh("bullet"), BULLETS)
	_model_bullets = _many(_lab.prop_mesh("bullet"), BULLETS)
	for shown: MultiMeshInstance3D in [_bullets, _model_bullets]:
		for i in shown.multimesh.mesh.get_surface_count():
			var paint: String = shown.multimesh.mesh.surface_get_material(i).resource_name
			shown.multimesh.mesh.surface_set_material(i, _lab.material(paint) if not paint.is_empty() else shown.multimesh.mesh.surface_get_material(i))
	var dot := SphereMesh.new()
	dot.radius = 0.011
	dot.height = 0.022
	dot.radial_segments = 6
	dot.rings = 3
	_dots = _many(dot, DOTS)
	_dots.material_override = _lab.shader_material(preload("res://shaders/path.gdshader"))
	_crumbs = _many(_chip(), CRUMBS)
	for i in CRUMBS:
		_crumbs.multimesh.set_instance_transform(i, Transform3D.IDENTITY)
	_crumbs.material_override = _lab.shader_material(preload("res://shaders/crumbs.gdshader"))
	add_child(_bullets)
	add_child(_dots)
	add_child(_crumbs)
	model.add_child(_model_bullets)


func _many(mesh: Mesh, count: int) -> MultiMeshInstance3D:
	var shown := MultiMeshInstance3D.new()
	shown.multimesh = MultiMesh.new()
	shown.multimesh.transform_format = MultiMesh.TRANSFORM_3D
	shown.multimesh.use_colors = true
	shown.multimesh.mesh = mesh
	shown.multimesh.instance_count = count
	shown.multimesh.custom_aabb = EVERYWHERE
	return shown


# A bent pyramid: four faces are enough for something this small.
func _chip() -> ArrayMesh:
	var corners := [Vector3(1, -0.5, 0.2), Vector3(-0.7, -0.6, 0.8), Vector3(-0.4, -0.4, -0.9), Vector3(0.1, 0.8, 0)]
	var tool := SurfaceTool.new()
	tool.begin(Mesh.PRIMITIVE_TRIANGLES)
	for face: Array in [[0, 1, 2], [0, 3, 1], [1, 3, 2], [2, 3, 0]]:
		var normal: Vector3 = (corners[face[2]] - corners[face[0]]).cross(corners[face[1]] - corners[face[0]]).normalized()
		for corner: int in face:
			tool.set_normal(normal)
			tool.add_vertex(corners[corner])
	return tool.commit()


func clear() -> void:
	core.clear_level()
	for shown in _shown:
		shown.queue_free()
	_shown.clear()
	model.visible = false
	_lab.shadows.clear()


# places: name, transform and whether it is the goal.
func build(places: Array) -> void:
	var firsts := []
	for place: Array in places:
		firsts.append(core.add_structure(place[0], place[1], place[2]))
	core.start_level()
	_pieces = ImageTexture.create_from_image(core.piece_image())
	_model_pieces = ImageTexture.create_from_image(core.piece_image())
	_chips = ImageTexture.create_from_image(core.crumb_image())
	_crumbs.material_override.set_shader_parameter("chips", _chips)
	for i in places.size():
		for small in [false, true]:
			var shown := MeshInstance3D.new()
			shown.mesh = _meshes[places[i][0]]
			var material := _lab.shader_material(SHADERS[places[i][0]])
			material.set_shader_parameter("poses", _model_pieces if small else _pieces)
			material.set_shader_parameter("first_piece", firsts[i])
			if material.shader == SHADERS.wall:
				material.set_shader_parameter("outer_albedo", preload("res://assets/textures/concrete_wall_008_Diffuse.jpg"))
				material.set_shader_parameter("outer_normal", preload("res://assets/textures/concrete_wall_008_nor_gl.jpg"))
				material.set_shader_parameter("inner_albedo", preload("res://assets/textures/gravel_embedded_concrete_Diffuse.jpg"))
				material.set_shader_parameter("inner_normal", preload("res://assets/textures/gravel_embedded_concrete_nor_gl.jpg"))
			shown.material_override = material
			if not small and material.shader != SHADERS.pane:
				_lab.shadows.add_pieces(shown.mesh, _pieces, firsts[i])
			(model if small else self as Node3D).add_child(shown)
			_shown.append(shown)
	update()


# After core.finish(): what the last step left.
func update() -> void:
	stats = core.stats()
	if stats.loose > 0 or stats.crumbs > 0 or stats.is_frozen:
		_pieces.update(core.piece_image())
		_lab.shadows.refresh()
		_chips.update(core.crumb_image())
	_fill(_bullets.multimesh, core.bullets())
	_fill(_dots.multimesh, core.paths() if stats.is_frozen else PackedFloat32Array())


# One of each thing that comes only later, until the next level is built.
func warm_up(at: Vector3) -> void:
	var one := PackedFloat32Array([1, 0, 0, at.x, 0, 1, 0, at.y, 0, 0, 1, at.z, 0, 0, 0, 1])
	for shown: MultiMeshInstance3D in [_dots, _bullets, _model_bullets]:
		_fill(shown.multimesh, one)
	model.visible = true


func show_model(second: float) -> void:
	_model_pieces.update(core.replay_image(second))
	_fill(_model_bullets.multimesh, core.replay_bullets(second))


func set_quality(step: Dictionary) -> void:
	core.set_limits(step.solid, step.crumbs)
	_crumbs.multimesh.visible_instance_count = step.crumbs
	for shown in _shown:
		(shown.material_override as ShaderMaterial).set_shader_parameter("faces", float(step.glass))


func _fill(to: MultiMesh, instances: PackedFloat32Array) -> void:
	var count := mini(instances.size() / 16, to.instance_count)
	to.visible_instance_count = count
	if count > 0:
		instances.resize(to.instance_count * 16)
		to.buffer = instances
