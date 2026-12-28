class_name WarmUp extends Node3D
# Draws every level once behind a black cover, before the player sees the room. A thing drawn for the first time in the
# middle of the blast would hold that frame.

const FRAMES := 4 # for each level
const FADE_SECONDS := 0.7

var _cover := StandardMaterial3D.new()
var _debris: Debris
var _start: Callable
var _drawn := 0
var _fade := 1.0


# start: builds the level of a number.
func _init(lab: Lab, debris: Debris, camera: Node3D, start: Callable) -> void:
	_debris = debris
	_start = start
	var cover := MeshInstance3D.new()
	cover.mesh = SphereMesh.new()
	cover.mesh.radius = 0.3
	cover.mesh.height = 0.6
	_cover.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	_cover.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	_cover.cull_mode = BaseMaterial3D.CULL_DISABLED
	_cover.no_depth_test = true
	_cover.render_priority = RenderingServer.MATERIAL_RENDER_PRIORITY_MAX
	_cover.albedo_color = Color.BLACK
	cover.material_override = _cover
	camera.add_child(cover)
	tree_exiting.connect(cover.queue_free)

	# Every material also has to meet the blast's light.
	var blast := Blast.new(lab, Vector3(0, 1.3, -2.2), Vector3.BACK, 1.0)
	blast.advance(0.05)
	add_child(blast)


# A frame was drawn. True once the player can see the room.
func advance(delta: float) -> bool:
	if _drawn < FRAMES * Levels.ALL.size():
		if _drawn % FRAMES == 0:
			_start.call(_drawn / FRAMES)
			_debris.core.finish()
			_debris.warm_up(Vector3(-0.4, 1.4, -2))
		_drawn += 1
		return false
	if visible:
		visible = false
		_start.call(0)
	_fade -= delta / FADE_SECONDS
	_cover.albedo_color.a = clampf(_fade, 0, 1)
	return _fade <= 0
