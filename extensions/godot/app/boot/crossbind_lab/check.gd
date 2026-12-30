extends Node3D
# Shows that the engine enters VR here, without a game: a wall of cubes to throw balls at.

const WALL := Vector2i(8, 6)
const CUBE := 0.22

var _xr: OpenXRInterface
var _label := Label3D.new()
var _hands: Array[XRController3D] = []
var _frames := 0
var _longest := 0.0
var _last := 0
var _from := 0
var _thrown := 0


func _say(about: Dictionary) -> void:
	print("CHECK ", JSON.stringify(about))


func _ready() -> void:
	_xr = XRServer.find_interface("OpenXR") as OpenXRInterface
	var is_xr := _xr != null and _xr.is_initialized()
	_say({ event = "ready", xr = is_xr, vendors = ClassDB.class_exists("OpenXRFbPassthroughGeometry"), driver = RenderingServer.get_current_rendering_driver_name() })
	_room()
	var origin := XROrigin3D.new()
	add_child(origin)
	if is_xr:
		origin.add_child(XRCamera3D.new())
		for tracker in ["left_hand", "right_hand"]:
			_hands.append(_hand(origin, tracker))
		_xr.session_begun.connect(_begun)
		for name in ["session_stopping", "session_focussed", "session_visible", "session_loss_pending", "instance_exiting"]:
			_xr.connect(name, func() -> void: _say({ event = name }))
		DisplayServer.window_set_vsync_mode(DisplayServer.VSYNC_DISABLED)
		get_viewport().use_xr = true
	else:
		var camera := Camera3D.new()
		camera.position = Vector3(0, 1.6, 0)
		add_child(camera)
		camera.make_current()


func _begun() -> void:
	var rate := _xr.display_refresh_rate
	if rate > 0:
		Engine.physics_ticks_per_second = int(rate)
	_say({ event = "session_begun", refresh = rate, rates = _xr.get_available_display_refresh_rates() })


func _hand(origin: Node3D, tracker: String) -> XRController3D:
	var hand := XRController3D.new()
	hand.tracker = tracker
	hand.pose = "aim"
	origin.add_child(hand)
	hand.add_child(_box(Vector3(0.04, 0.04, 0.16), Color.WHITE))
	hand.button_pressed.connect(func(name: String) -> void: _pressed(hand, name))
	return hand


func _pressed(hand: XRController3D, name: String) -> void:
	_say({ event = "button", hand = hand.tracker, button = name })
	if name == "trigger_click":
		_throw(hand.global_transform)
	elif name == "by_button":
		_say({ event = "quit" })
		get_tree().quit()


func _throw(from: Transform3D) -> void:
	_thrown += 1
	var ball := RigidBody3D.new()
	var shape := CollisionShape3D.new()
	shape.shape = SphereShape3D.new()
	shape.shape.radius = 0.1
	var look := MeshInstance3D.new()
	look.mesh = SphereMesh.new()
	look.mesh.radius = 0.1
	look.mesh.height = 0.2
	ball.add_child(shape)
	ball.add_child(look)
	ball.mass = 3
	add_child(ball)
	ball.global_position = from.origin - from.basis.z * 0.2
	ball.linear_velocity = -from.basis.z * 9


func _box(size: Vector3, color: Color) -> MeshInstance3D:
	var box := MeshInstance3D.new()
	box.mesh = BoxMesh.new()
	box.mesh.size = size
	var paint := StandardMaterial3D.new()
	paint.albedo_color = color
	box.mesh.material = paint
	return box


func _solid(body: PhysicsBody3D, size: Vector3, color: Color, at: Vector3) -> void:
	var shape := CollisionShape3D.new()
	shape.shape = BoxShape3D.new()
	shape.shape.size = size
	body.add_child(shape)
	body.add_child(_box(size, color))
	body.position = at
	add_child(body)


func _room() -> void:
	var sun := DirectionalLight3D.new()
	sun.rotation_degrees = Vector3(-50, -30, 0)
	add_child(sun)
	var world := WorldEnvironment.new()
	world.environment = Environment.new()
	world.environment.background_mode = Environment.BG_COLOR
	world.environment.background_color = Color(0.06, 0.09, 0.16)
	world.environment.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	world.environment.ambient_light_color = Color(0.6, 0.65, 0.8)
	add_child(world)
	_solid(StaticBody3D.new(), Vector3(12, 0.2, 12), Color(0.25, 0.3, 0.4), Vector3(0, -0.1, 0))
	for x in WALL.x:
		for y in WALL.y:
			_solid(RigidBody3D.new(), Vector3.ONE * CUBE, Color.from_hsv(float(x) / WALL.x, 0.6, 0.95),
				Vector3((x - WALL.x / 2.0 + 0.5) * CUBE, (y + 0.5) * CUBE, -2.5))
	_label.position = Vector3(0, 2.0, -2.3)
	_label.pixel_size = 0.0025
	_label.text = "Godot"
	add_child(_label)


func _process(_delta: float) -> void:
	var now := Time.get_ticks_usec()
	if _last > 0:
		_longest = maxf(_longest, (now - _last) / 1000.0)
	_last = now
	_frames += 1
	if now - _from < 1000000:
		return
	var fps := roundi(_frames * 1000000.0 / (now - _from)) if _from > 0 else 0
	var seen := 0
	for hand in _hands:
		seen += int(hand.get_has_tracking_data())
	_label.text = "%d fps\ntrigger: throw a ball   B or Y: back" % fps
	_say({ fps = fps, longest = snappedf(_longest, 0.1), thrown = _thrown, hands = seen })
	_frames = 0
	_longest = 0.0
	_from = now
