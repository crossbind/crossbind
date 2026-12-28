class_name Shadows extends SubViewport
# Draws what throws a shadow, in a small world of its own that the light's camera looks at.

const PIECE := preload("res://shaders/shadow_piece.gdshader")
const PROP := preload("res://shaders/shadow_prop.gdshader")
# As in shadow.gdshaderinc.
const KEY := Vector3(-0.35629, 0.81438, 0.45809)
const KEY_RIGHT := Vector3(0.78935, 0.0, 0.61394)
const KEY_UP := Vector3(0.49998, 0.58033, -0.64283)
const CENTER := Vector3(0, 1.5, -4)
const SIZE := 12.4
const RANGE := 12.0

var is_on := true
var _still := ShaderMaterial.new()
var _casts: Array[Node] = []


func _init() -> void:
	size = Vector2i(1024, 1024)
	own_world_3d = true
	msaa_3d = Viewport.MSAA_DISABLED
	positional_shadow_atlas_size = 0
	render_target_update_mode = SubViewport.UPDATE_ONCE
	_still.shader = PROP
	var world := WorldEnvironment.new()
	world.environment = Environment.new()
	world.environment.background_mode = Environment.BG_COLOR
	world.environment.background_color = Color.BLACK
	world.environment.ambient_light_source = Environment.AMBIENT_SOURCE_DISABLED
	add_child(world)
	var camera := Camera3D.new()
	camera.projection = Camera3D.PROJECTION_ORTHOGONAL
	camera.size = SIZE
	camera.near = 0.05
	camera.far = RANGE + 0.1
	camera.transform = Transform3D(Basis(KEY_RIGHT, KEY_UP, KEY), CENTER + KEY * RANGE / 2)
	add_child(camera)


func clear() -> void:
	for cast in _casts:
		cast.queue_free()
	_casts.clear()


# One that is furniture stays when the level goes.
func add_prop(mesh: Mesh, at: Transform3D, is_furniture := false) -> MeshInstance3D:
	return _add(mesh, at, _still, is_furniture)


func add_pieces(mesh: Mesh, poses: Texture2D, first: int) -> void:
	var material := ShaderMaterial.new()
	material.shader = PIECE
	material.set_shader_parameter("poses", poses)
	material.set_shader_parameter("first_piece", first)
	_add(mesh, Transform3D.IDENTITY, material)


# Asks for a new picture; without one the last stays.
func refresh() -> void:
	if is_on:
		render_target_update_mode = SubViewport.UPDATE_ONCE


func _add(mesh: Mesh, at: Transform3D, material: Material, is_furniture := false) -> MeshInstance3D:
	var cast := MeshInstance3D.new()
	cast.mesh = mesh
	cast.transform = at
	cast.material_override = material
	add_child(cast)
	if not is_furniture:
		_casts.append(cast)
	return cast
