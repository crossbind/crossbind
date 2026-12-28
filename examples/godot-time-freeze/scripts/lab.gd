class_name Lab extends Node3D
# The room, its light and the materials everything in it shares.

const PROP_SHADER := preload("res://shaders/prop.gdshader")
const ROOM_SHADER := preload("res://shaders/room.gdshader")
const TEXTURED := {
	floor = ["concrete_floor_worn_001", 1.0, 0.95, 0.0], wall = ["concrete_wall_008", 0.3, 1.0, 0.0], ceiling = ["concrete_slab_wall", 0.3, 1.0, 0.0],
	metal = ["metal_plate_02", 0.35, 0.8, 0.6], shutter = ["painted_metal_shutter", 1.0, 0.8, 0.2],
}
# Tint, roughness, metalness, glow, its strength.
const PLAIN := {
	dark = [Color(0.19, 0.197, 0.21), 0.5, 0.0], white = [Color(0.83, 0.83, 0.82), 0.45, 0.0], yellow = [Color(0.87, 0.6, 0.12), 0.45, 0.0],
	red = [Color(0.62, 0.07, 0.05), 0.35, 0.0], steel = [Color(0.72, 0.73, 0.75), 0.3, 1.0], brass = [Color(0.86, 0.66, 0.36), 0.22, 1.0],
	copper = [Color(0.83, 0.52, 0.36), 0.25, 1.0], rust = [Color(0.4, 0.27, 0.2), 0.9, 0.0],
	glow = [Color.BLACK, 0.5, 0.0, Color(0.1, 0.65, 0.9), 1.6], "red glow" = [Color.BLACK, 0.5, 0.0, Color(1, 0.08, 0.04), 3.0],
	lamp = [Color.BLACK, 0.5, 0.0, Color(1, 0.95, 0.88), 6.0], "dim lamp" = [Color.BLACK, 0.5, 0.0, Color(0.8, 0.9, 1), 2.6],
	warm = [Color.BLACK, 0.5, 0.0, Color(1, 0.45, 0.14), 6.0], screen = [Color(0.05, 0.08, 0.1), 0.1, 0.0, Color(0.05, 0.3, 0.42), 0.35],
}
const COLUMNS := [-7.6, -4.6, -1.6, 1.4]

var panorama: Texture2D = preload("res://assets/room_panorama.hdr")
var shadows := Shadows.new()
var _props := {}
var _materials := {}
var _lit: Array[WeakRef] = [] # every material the key light falls on


func _init() -> void:
	add_child(shadows)
	var room: Node = preload("res://assets/room.glb").instantiate()
	var props: Node = preload("res://assets/props.glb").instantiate()
	for one: MeshInstance3D in props.find_children("*", "MeshInstance3D", true, false):
		_props[String(one.name)] = one.mesh
	var room_mesh: MeshInstance3D = room.find_children("*", "MeshInstance3D", true, false)[0]
	var shown := MeshInstance3D.new()
	shown.mesh = room_mesh.mesh
	for i in shown.mesh.get_surface_count():
		shown.set_surface_override_material(i, _room_material(shown.mesh.surface_get_material(i).resource_name))
	add_child(shown)
	room.free()
	props.free()

	var world := WorldEnvironment.new()
	world.environment = Environment.new()
	world.environment.background_mode = Environment.BG_COLOR
	world.environment.background_color = Color.BLACK
	world.environment.ambient_light_source = Environment.AMBIENT_SOURCE_DISABLED
	world.environment.reflected_light_source = Environment.REFLECTION_SOURCE_DISABLED
	world.environment.tonemap_mode = Environment.TONE_MAPPER_ACES
	world.environment.tonemap_exposure = 1.15
	add_child(world)


func _room_material(paint: String) -> ShaderMaterial:
	var made := ShaderMaterial.new()
	made.shader = ROOM_SHADER
	_light(made)
	made.set_shader_parameter("light_map", preload("res://assets/room_light.png"))
	if TEXTURED.has(paint):
		var image: Array = TEXTURED[paint]
		var file := "res://assets/textures/%s_%s.jpg"
		made.set_shader_parameter("albedo_map", load(file % [image[0], "Diffuse"]))
		made.set_shader_parameter("normal_map", load(file % [image[0], "nor_gl"]))
		made.set_shader_parameter("arm_map", load(file % [image[0], "arm"]))
		made.set_shader_parameter("saturation", image[1])
		made.set_shader_parameter("roughness_scale", image[2])
		made.set_shader_parameter("metalness", image[3])
		return made
	var plain: Array = PLAIN[paint]
	made.set_shader_parameter("tint", plain[0])
	made.set_shader_parameter("roughness_scale", plain[1])
	made.set_shader_parameter("relief", 0.0)
	if plain.size() > 3:
		made.set_shader_parameter("glow", plain[3])
		made.set_shader_parameter("glow_strength", plain[4])
	return made


func material(paint: String) -> ShaderMaterial:
	if not _materials.has(paint):
		var plain: Array = PLAIN[paint]
		var made := ShaderMaterial.new()
		made.shader = PROP_SHADER
		_light(made)
		made.set_shader_parameter("tint", plain[0])
		made.set_shader_parameter("roughness", plain[1])
		made.set_shader_parameter("metalness", plain[2])
		if plain.size() > 3:
			made.set_shader_parameter("glow", plain[3])
			made.set_shader_parameter("glow_strength", plain[4])
		_materials[paint] = made
	return _materials[paint]


func shader_material(shader: Shader) -> ShaderMaterial:
	var made := ShaderMaterial.new()
	made.shader = shader
	_light(made)
	return made


func set_shadows(are_on: bool) -> void:
	shadows.is_on = are_on
	_lit = _lit.filter(func(one: WeakRef) -> bool: return one.get_ref() != null)
	for one in _lit:
		(one.get_ref() as ShaderMaterial).set_shader_parameter("shadow_share", float(are_on))


func _light(made: ShaderMaterial) -> void:
	made.set_shader_parameter("panorama", panorama)
	made.set_shader_parameter("shadow_map", shadows.get_texture())
	made.set_shader_parameter("shadow_share", float(shadows.is_on))
	_lit.append(weakref(made))


func prop_mesh(prop: String) -> Mesh:
	return _props[prop]


func prop(prop_name: String, at := Transform3D.IDENTITY) -> MeshInstance3D:
	var made := MeshInstance3D.new()
	made.mesh = _props[prop_name]
	made.transform = at
	for i in made.mesh.get_surface_count():
		made.set_surface_override_material(i, material(made.mesh.surface_get_material(i).resource_name))
	return made


# The still parts of the room, as centers and half sizes.
static func boxes() -> Array:
	var all := [
		[Vector3(0, -0.5, -3), Vector3(5, 0.5, 7)], [Vector3(0, 4.5, -3), Vector3(5, 0.5, 7)], [Vector3(0, 2, -9.5), Vector3(5, 3, 0.5)],
		[Vector3(0, 2, 3.5), Vector3(5, 3, 0.5)], [Vector3(-4.5, 2, -3), Vector3(0.5, 3, 7)], [Vector3(4.5, 2, -3), Vector3(0.5, 3, 7)],
	]
	for z: float in COLUMNS:
		all.append([Vector3(0, 3.84, z), Vector3(4, 0.16, 0.16)])
		for side: float in [-1.0, 1.0]:
			all.append([Vector3(side * 3.89, 2, z), Vector3(0.11, 2, 0.2)])
	return all
