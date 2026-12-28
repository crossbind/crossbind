class_name Desktop extends Node
# The game without a headset. The mouse looks around, or holds the hand with the right button:
# space presses the console's button, Q stops time, the left button grabs, the wheel reaches.

const LOOK := 0.0025

var hands: Hands
var camera: Camera3D
var console: Node3D
var _reach := 0.6
var _aim := Vector2.ZERO
var _turn := Basis.IDENTITY
var _is_pressing := 0.0
var _pinch := Hands.closed_pinch()
var _puppet := {palm = Transform3D.IDENTITY, grab = false, time = false, is_placed = true}
var _other := {palm = Transform3D.IDENTITY, grab = false, time = false, is_placed = true}


func _ready() -> void:
	hands.puppets = [_other, _puppet]


func _input(event: InputEvent) -> void:
	if event is InputEventMouseMotion:
		if Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT) and Input.is_key_pressed(KEY_SHIFT):
			_turn = Basis(camera.global_basis.y, -event.relative.x * 0.008) * Basis(camera.global_basis.x, -event.relative.y * 0.008) * _turn
		elif Input.is_mouse_button_pressed(MOUSE_BUTTON_RIGHT):
			camera.rotation.y -= event.relative.x * LOOK
			camera.rotation.x = clampf(camera.rotation.x - event.relative.y * LOOK, -1.4, 1.4)
		else:
			_aim = event.position
	elif event is InputEventMouseButton and event.pressed:
		if event.button_index == MOUSE_BUTTON_WHEEL_UP:
			_reach = minf(_reach + 0.12, 8.0)
		elif event.button_index == MOUSE_BUTTON_WHEEL_DOWN:
			_reach = maxf(_reach - 0.12, 0.3)
	elif event is InputEventKey and event.pressed and not event.echo:
		if event.keycode == KEY_SPACE:
			_is_pressing = 0.35
		elif event.keycode == KEY_ESCAPE:
			get_tree().quit()


func _process(delta: float) -> void:
	_is_pressing -= delta
	_puppet.grab = Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT)
	_other.time = Input.is_key_pressed(KEY_Q)
	var at := camera.project_position(_aim, _reach)
	if _is_pressing > 0:
		at = console.global_position + Vector3(0, 0.86, 0.07)
	if not _puppet.grab:
		_turn = Basis.IDENTITY
	var basis := _turn * camera.global_basis
	_puppet.palm = Transform3D(basis, at if _is_pressing > 0 else at - basis * _pinch)
	_other.palm = camera.global_transform * Transform3D(Basis.IDENTITY, Vector3(-0.22, -0.2, -0.42))
