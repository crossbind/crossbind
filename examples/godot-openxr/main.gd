extends Node3D

const HANDS := [&"/user/hand_tracker/left", &"/user/hand_tracker/right"]
const THUMB := XRHandTracker.HAND_JOINT_THUMB_TIP
const INDEX := XRHandTracker.HAND_JOINT_INDEX_FINGER_TIP
const VALID := XRHandTracker.HAND_JOINT_FLAG_POSITION_VALID
const BLEND := XRInterface.XR_ENV_BLEND_MODE_ALPHA_BLEND

var pulse: Object
var xr: XRInterface
var pinched := [false, false]


func _ready() -> void:
	if not ClassDB.can_instantiate("Pulse"):
		push_error("Build the crossbind Pulse GDExtension for this platform.")
		get_tree().quit(1)
		return
	pulse = ClassDB.instantiate("Pulse")
	xr = XRServer.find_interface("OpenXR")
	if DisplayServer.get_name() == "headless":
		_check_input()
	elif xr and xr.is_initialized():
		DisplayServer.window_set_vsync_mode(DisplayServer.VSYNC_DISABLED)
		get_viewport().use_xr = true
		if BLEND in xr.get_supported_environment_blend_modes():
			$Hint.text += "\nPress A or X for passthrough"
	else:
		set_process(false)
		$Rig/Head.position.y = 1.5
		$Hint.text = "Connect an OpenXR headset and restart"


func _pressed(action: StringName, right: bool) -> void:
	if action == &"trigger_click":
		$Score.text = str(pulse.tap(right))
		var material: StandardMaterial3D = $Ring.mesh.material
		material.albedo_color = Color("ff9452") if right else Color("6bddff")
	elif action == &"ax_button" and xr and BLEND in xr.get_supported_environment_blend_modes():
		var enable := xr.environment_blend_mode != BLEND
		if xr.set_environment_blend_mode(BLEND if enable else XRInterface.XR_ENV_BLEND_MODE_OPAQUE):
			get_viewport().transparent_bg = enable


func _process(_delta: float) -> void:
	for side in HANDS.size():
		var hand := XRServer.get_tracker(HANDS[side]) as XRHandTracker
		if not hand or not hand.has_tracking_data or hand.hand_tracking_source == XRHandTracker.HAND_TRACKING_SOURCE_CONTROLLER:
			pinched[side] = false
			continue
		if not (hand.get_hand_joint_flags(THUMB) & hand.get_hand_joint_flags(INDEX) & VALID):
			continue
		var thumb := hand.get_hand_joint_transform(THUMB).origin
		var finger := hand.get_hand_joint_transform(INDEX).origin
		# Use separate pinch and release thresholds to avoid triggering repeatedly.
		var closed := thumb.distance_to(finger) < (0.04 if pinched[side] else 0.02)
		if closed and not pinched[side]:
			_pressed(&"trigger_click", side == 1)
		pinched[side] = closed


# The exported game exercises its scene connections and the native state machine without a headset.
func _check_input() -> void:
	set_process(false)
	$Rig/Left.button_pressed.emit(&"trigger_click")
	$Rig/Right.button_pressed.emit(&"trigger_click")
	$Rig/Right.button_pressed.emit(&"grip_click")
	var passed: bool = $Score.text == "2"
	$Rig/Right.button_pressed.emit(&"trigger_click")
	passed = passed and $Score.text == "1"

	# A tracked pinch held for two frames must count as a single left-hand tap.
	var hand := XRHandTracker.new()
	hand.name = HANDS[0]
	hand.has_tracking_data = true
	hand.hand_tracking_source = XRHandTracker.HAND_TRACKING_SOURCE_UNOBSTRUCTED
	hand.set_hand_joint_flags(THUMB, VALID)
	hand.set_hand_joint_flags(INDEX, VALID)
	XRServer.add_tracker(hand)
	_process(0)
	_process(0)
	XRServer.remove_tracker(hand)
	if not passed or $Score.text != "2":
		push_error("Unexpected XR input or streak")
		get_tree().quit(1)
		return
	print("Pulse controller and native streak check passed")
	get_tree().quit()
