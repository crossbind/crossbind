class_name Blast extends Node3D
# Fire, dust and light of one explosion, all from the scene's time since it.

const FIRES := 14
const PUFFS := 20
static var _noise: NoiseTexture2D

var since := 0.0
var _material: ShaderMaterial
var _light := OmniLight3D.new()


func _init(lab: Lab, at: Vector3, forward: Vector3, dust: float) -> void:
	position = at
	if _noise == null:
		_noise = NoiseTexture2D.new()
		_noise.width = 256
		_noise.height = 256
		_noise.seamless = true
		_noise.generate_mipmaps = true
		_noise.noise = FastNoiseLite.new()
		(_noise.noise as FastNoiseLite).frequency = 0.018
	_material = lab.shader_material(preload("res://shaders/blast.gdshader"))
	_material.set_shader_parameter("noise", _noise)
	_material.set_shader_parameter("strength", dust)
	var shown := MultiMeshInstance3D.new()
	shown.multimesh = MultiMesh.new()
	shown.multimesh.transform_format = MultiMesh.TRANSFORM_3D
	shown.multimesh.use_colors = true
	shown.multimesh.use_custom_data = true
	shown.multimesh.mesh = QuadMesh.new()
	shown.multimesh.mesh.size = Vector2(2, 2)
	shown.multimesh.instance_count = FIRES + PUFFS
	shown.multimesh.custom_aabb = AABB(Vector3(-8, -8, -8), Vector3(16, 16, 16))
	var random := RandomNumberGenerator.new()
	random.seed = 5
	for i in FIRES + PUFFS:
		var way := Vector3(random.randf_range(-1, 1), random.randf_range(-0.4, 0.8), random.randf_range(-0.5, 0.5)) + forward * random.randf_range(0.1, 1.0)
		var is_fire := i >= PUFFS # last, so that it shines over the dust
		shown.multimesh.set_instance_transform(i, Transform3D.IDENTITY)
		shown.multimesh.set_instance_color(i, Color(random.randf(), 0, 0))
		shown.multimesh.set_instance_custom_data(i, Color(way.x, way.y, way.z, 1.0 if is_fire else 0.0))
	shown.material_override = _material
	add_child(shown)
	_light.light_color = Color(1, 0.55, 0.22)
	_light.omni_range = 7
	_light.position = forward * 0.9
	add_child(_light)


func advance(scene_seconds: float) -> void:
	since += scene_seconds
	_material.set_shader_parameter("since", since)
	_light.light_energy = 5.0 * exp(-since * 9.0)
	_light.visible = _light.light_energy > 0.05
	if since > 6:
		queue_free()
