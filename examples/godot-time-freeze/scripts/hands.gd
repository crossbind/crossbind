class_name Hands extends Node3D
# Both hands as 26 joints, from hand tracking or posed after a controller's grip and trigger. The game, the physics and
# the picture all take them from here.

signal time_pressed

const TRACKERS := [&"/user/hand_tracker/left", &"/user/hand_tracker/right"]
const KNUCKLES := [3, 8, 13, 18, 23]
const TIPS := [5, 10, 15, 20, 25]
# In a right hand held out to be shaken: thumb up, fingers to -z, the palm to -x. Knuckle, then each bone's length.
const FINGERS := [
	[Vector3(0, 0.028, -0.045), 0.042, 0.025, 0.021], [Vector3(0, 0.007, -0.05), 0.046, 0.029, 0.022],
	[Vector3(0, -0.013, -0.045), 0.042, 0.027, 0.022], [Vector3(0, -0.032, -0.036), 0.033, 0.02, 0.02],
]
const THUMB_OPEN := [Vector3(-0.012, 0.026, 0.012), Vector3(-0.022, 0.044, -0.014), Vector3(-0.03, 0.056, -0.042), Vector3(-0.034, 0.062, -0.066)]
const THUMB_SHUT := [Vector3(-0.014, 0.024, 0.01), Vector3(-0.034, 0.034, -0.018), Vector3(-0.052, 0.026, -0.04), Vector3(-0.06, 0.012, -0.054)]
const BONES := [[1, 2], [2, 3], [3, 4], [4, 5], [1, 6], [6, 7], [7, 8], [8, 9], [9, 10], [1, 11], [11, 12], [12, 13], [13, 14], [14, 15],
	[1, 16], [16, 17], [17, 18], [18, 19], [19, 20], [1, 21], [21, 22], [22, 23], [23, 24], [24, 25], [7, 12], [12, 17], [17, 22]]
# A reach beyond this grows with its square, so that a hand gets to the far wall while time stands still.
const NEAR_REACH := 0.34
const FAR_REACH := 24.0
const CLOSED := 0.9 # how far a grabbing hand curls
const PINCH := Vector2(0.022, 0.04) # closes, opens
const FIST := Vector2(0.062, 0.085)
const FIST_SECONDS := 0.1

class OneHand:
	var joints := PackedVector3Array()
	var palm := Transform3D.IDENTITY
	var is_tracked := false
	var is_grabbing := false
	var is_bare := false
	var is_time_held := false
	var fist_seconds := 0.0
	var ring: MeshInstance3D

var sides: Array[OneHand] = [OneHand.new(), OneHand.new()]
var main_side := 1 # it grabs; the other one stops time
var reach_share := 0.0 # 0 while time runs, 1 while it stands still
var puppets: Array = [null, null] # {palm, grab, time} from the desktop or the robot in place of a device
var _origin: XROrigin3D
var _head: Node3D
var _controllers: Array[XRController3D]
var _glove := MultiMesh.new()


func _init(lab: Lab, origin: XROrigin3D, head: Node3D, controllers: Array[XRController3D]) -> void:
	_origin = origin
	_head = head
	_controllers = controllers
	var bone := CapsuleMesh.new()
	bone.radius = 0.5
	bone.height = 2.0
	bone.radial_segments = 14
	bone.rings = 4
	_glove.transform_format = MultiMesh.TRANSFORM_3D
	_glove.use_colors = true
	_glove.mesh = bone
	_glove.instance_count = 2 * (BONES.size() + 26)
	_glove.custom_aabb = AABB(Vector3(-20, -20, -20), Vector3(40, 40, 40))
	var shown := MultiMeshInstance3D.new()
	shown.multimesh = _glove
	shown.material_override = lab.shader_material(preload("res://shaders/glove.gdshader"))
	add_child(shown)
	for side in sides:
		side.joints.resize(26)
		side.ring = MeshInstance3D.new()
		var ring := TorusMesh.new()
		ring.inner_radius = 0.034
		ring.outer_radius = 0.042
		ring.rings = 40
		ring.ring_segments = 8
		side.ring.mesh = ring
		var material := ShaderMaterial.new()
		material.shader = preload("res://shaders/ring.gdshader")
		side.ring.material_override = material
		add_child(side.ring)


func points(index: int) -> PackedVector3Array:
	var side := sides[index]
	var out := PackedVector3Array([side.palm.origin])
	for joint: int in KNUCKLES + TIPS:
		out.append(side.joints[joint])
	return out


func buzz(index: int, strength: float) -> void:
	if not sides[index].is_bare:
		_controllers[index].trigger_haptic_pulse("haptic", 0.0, clampf(strength, 0.05, 1.0), 0.03, 0.0)


func update(delta: float, energy: float) -> void:
	for index in 2:
		var side := sides[index]
		var tracker := XRServer.get_tracker(TRACKERS[index]) as XRHandTracker
		var is_bare: bool = puppets[index] == null and tracker != null and tracker.has_tracking_data \
			and tracker.hand_tracking_source != XRHandTracker.HAND_TRACKING_SOURCE_CONTROLLER
		side.is_bare = is_bare
		var time_held := false
		if puppets[index] != null:
			side.is_tracked = true
			side.is_grabbing = puppets[index].grab
			time_held = puppets[index].time
			_pose(side, index, puppets[index].palm, CLOSED if side.is_grabbing else 0.12, CLOSED if side.is_grabbing or time_held else 0.12)
		elif is_bare:
			_track(side, tracker)
			time_held = _is_fist(side, delta)
		else:
			time_held = _read_controller(side, index)
		_stretch(side, index)
		if time_held and not side.is_time_held and side.is_tracked and (index != main_side or not is_bare):
			time_pressed.emit()
		side.is_time_held = time_held
		var wrist := side.joints[1]
		side.ring.visible = side.is_tracked and index != main_side
		if side.ring.visible:
			var along := (side.palm.origin - wrist).normalized()
			side.ring.global_transform = Transform3D(Basis(Quaternion(Vector3.UP, along)), wrist - along * 0.02)
			(side.ring.material_override as ShaderMaterial).set_shader_parameter("energy", energy)
	_draw()


func _read_controller(side: OneHand, index: int) -> bool:
	var controller := _controllers[index]
	side.is_tracked = controller.get_has_tracking_data()
	if not side.is_tracked:
		return false
	var grip := controller.get_float("grip")
	var trigger := controller.get_float("trigger")
	var held := maxf(grip, trigger)
	side.is_grabbing = index == main_side and held > (0.35 if side.is_grabbing else 0.6)
	if controller.is_button_pressed("by_button") and index != main_side:
		main_side = index # the hand whose upper button is pressed grabs from now on
	# OpenXR's grip points -z to the thumb and +x to the right.
	var at := controller.global_transform.orthonormalized()
	var palm := Transform3D(Basis(at.basis.x, -at.basis.z, at.basis.y), at.origin)
	_pose(side, index, palm, lerpf(0.12, 0.95, trigger), lerpf(0.12, 0.95, grip))
	return controller.is_button_pressed("ax_button") or (index != main_side and held > (0.35 if side.is_time_held else 0.6))


func _track(side: OneHand, tracker: XRHandTracker) -> void:
	side.is_tracked = true
	var origin := _origin.global_transform
	for joint in 26:
		side.joints[joint] = origin * tracker.get_hand_joint_transform(joint).origin
	side.palm = (origin * tracker.get_hand_joint_transform(XRHandTracker.HAND_JOINT_PALM)).orthonormalized()
	var pinch := side.joints[5].distance_to(side.joints[10])
	side.is_grabbing = pinch < (PINCH.y if side.is_grabbing else PINCH.x)


func _is_fist(side: OneHand, delta: float) -> bool:
	var spread := 0.0
	for tip: int in [10, 15, 20, 25]:
		spread += side.joints[tip].distance_to(side.palm.origin) / 4
	side.fist_seconds = side.fist_seconds + delta if spread < (FIST.y if side.is_time_held else FIST.x) else 0.0
	return side.fist_seconds > FIST_SECONDS


# Where a closed right hand holds what it grabs, from its palm.
static func closed_pinch() -> Vector3:
	var hand := OneHand.new()
	hand.joints.resize(26)
	_pose(hand, 1, Transform3D.IDENTITY, CLOSED, CLOSED)
	return (hand.joints[5] + hand.joints[10]) / 2


static func _pose(side: OneHand, index: int, palm: Transform3D, index_curl: float, curl: float) -> void:
	var mirror := Vector3(1 if index == 1 else -1, 1, 1)
	side.palm = palm
	side.joints[0] = palm.origin
	side.joints[1] = palm * Vector3(0, 0, 0.065)
	for i in 4:
		side.joints[2 + i] = palm * (THUMB_OPEN[i].lerp(THUMB_SHUT[i], maxf(index_curl, curl)) * mirror)
	for finger in 4:
		var shape: Array = FINGERS[finger]
		var bent := index_curl if finger == 0 else curl
		var at: Vector3 = shape[0]
		var first := 6 + finger * 5
		side.joints[first] = palm * (Vector3(at.x, at.y * 0.8, 0.012) * mirror)
		side.joints[first + 1] = palm * (at * mirror)
		var angle := 0.0
		for bone in 3:
			angle += bent * [1.25, 1.65, 0.95][bone]
			at += Vector3(-sin(angle), at.y * 0.9 * (1.0 - bent), -cos(angle)) * float(shape[bone + 1])
			side.joints[first + 2 + bone] = palm * (at * mirror)


func _stretch(side: OneHand, index: int) -> void:
	if not side.is_tracked or reach_share <= 0.0 or puppets[index] != null:
		return
	var yaw := Basis(Vector3.UP, _head.global_rotation.y)
	var shoulder := _head.global_position + yaw * Vector3(0.18 if index == 1 else -0.18, -0.22, 0.02)
	var arm := side.palm.origin - shoulder
	var beyond := maxf(0.0, arm.length() - NEAR_REACH)
	var further := arm.normalized() * (FAR_REACH * beyond * beyond * reach_share)
	# It stays in the room.
	var to := (side.palm.origin + further).clamp(Vector3(-3.9, 0.06, -8.9), Vector3(3.9, 3.9, 2.9))
	further = to - side.palm.origin
	side.palm.origin = to
	for joint in 26:
		side.joints[joint] += further


func _draw() -> void:
	var instance := 0
	for index in 2:
		var side := sides[index]
		if not side.is_tracked:
			continue
		for bone: Array in BONES:
			var from: Vector3 = side.joints[bone[0]]
			var to: Vector3 = side.joints[bone[1]]
			var is_palm: bool = bone[0] == 1 or bone[1] in [2, 3] or bone[0] in [6, 11, 16, 21, 7, 12, 17] and bone[1] in [7, 12, 17, 22]
			var width := 0.03 if is_palm else 0.0185
			var along := to - from
			if along.length() < 0.001:
				continue
			var turned := Basis(Quaternion(Vector3.UP, along.normalized()))
			_glove.set_instance_transform(instance, Transform3D(turned.scaled_local(Vector3(width, (along.length() + width) / 2, width)), (from + to) / 2))
			_glove.set_instance_color(instance, Color(0, 0, 0))
			instance += 1
		for joint in 26:
			if joint in [0, 1, 2, 6, 11, 16, 21]:
				continue
			var size := 0.0215 if joint in KNUCKLES or joint in [7, 12, 17, 22] else 0.0195
			_glove.set_instance_transform(instance, Transform3D(Basis.from_scale(Vector3(size, size / 2, size)), side.joints[joint]))
			_glove.set_instance_color(instance, Color(1, 0.45 if joint in TIPS else 0.04, 0))
			instance += 1
	_glove.visible_instance_count = instance
