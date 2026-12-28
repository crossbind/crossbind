class_name Robot extends RefCounted
# Plays the game with a hand of its own, through the same joints a player moves, for the check without a headset.

const SWEEP_SECONDS := 0.4
const TURN_SECONDS := 0.7

var hand := {palm = Transform3D(Basis.IDENTITY, Vector3(0.25, 1.1, -0.35)), grab = false, time = false}
var other := {palm = Transform3D(Basis.IDENTITY, Vector3(-0.25, 1.1, -0.35)), grab = false, time = false}
var pushes := 0
var turns := 0
var _task: Dictionary
var _tries := {}
var _clock := 0.0
var _pinch := Hands.closed_pinch()


func press_button(at: Vector3) -> void:
	hand.palm.origin = at + Vector3(0, 0.02, 0.05)


func rest() -> void:
	hand.palm = Transform3D(Basis.IDENTITY, Vector3(0.25, 1.1, -0.35))
	hand.grab = false


# One step of the work in frozen time. True once nothing is left to do.
func work(delta: float, debris: Debris, plates: Array) -> bool:
	_clock += delta
	if _task.is_empty():
		_task = _next(debris, plates)
		_clock = 0.0
		if _task.is_empty():
			rest()
			return true
	if _task.has("plate"):
		_turn_bullet()
	else:
		_sweep()
	return false


func _next(debris: Debris, plates: Array) -> Dictionary:
	var bullets: PackedFloat32Array = debris.core.bullets()
	var count := bullets.size() / 16
	var free := range(plates.size())
	for i in count:
		free.erase(int(bullets[i * 16 + 12]) - 1)
	for i in count:
		var at := Vector3(bullets[i * 16 + 3], bullets[i * 16 + 7], bullets[i * 16 + 11])
		var nose := Vector3(bullets[i * 16 + 1], bullets[i * 16 + 5], bullets[i * 16 + 9])
		var is_done := bullets[i * 16 + 12] > 0.5 or bullets[i * 16 + 14] > 0.5 or nose.y > 0.5
		if is_done:
			continue
		var tried: int = _tries.get(i, 0)
		_tries[i] = tried + 1
		if tried < free.size():
			return {at = at, nose = nose, plate = plates[free[tried]][0]}
		# It reaches none of them: up into the ceiling with it.
		return {at = at, nose = nose, plate = at + Vector3(0, 1.5, -0.7)}
	var threats: PackedVector3Array = debris.core.threats()
	if threats.is_empty():
		return {}
	pushes += 1
	return {at = threats[0], side = -1.0 if threats[0].x < Levels.VASE_AT.x else 1.0}


func _sweep() -> void:
	hand.grab = false
	hand.palm = Transform3D(Basis.IDENTITY, _task.at + Vector3(_task.side * (-0.24 + _clock * 1.5), 0, 0))
	if _clock > SWEEP_SECONDS:
		hand.palm.origin = Vector3(0.25, 0.4, 0.4)
		if _clock > SWEEP_SECONDS + 0.08:
			_task = {}


func _turn_bullet() -> void:
	var to: Vector3 = (_task.plate - _task.at).normalized()
	var turn := Quaternion(_task.nose, to)
	var share := clampf((_clock - 0.1) / TURN_SECONDS, 0, 1)
	var basis := Basis(Quaternion.IDENTITY.slerp(turn, share))
	hand.palm = Transform3D(basis, _task.at - basis * _pinch)
	hand.grab = _clock > 0.05 and share < 1.0
	if share >= 1.0 and _clock > TURN_SECONDS + 0.3:
		hand.palm.origin = Vector3(0.25, 0.4, 0.4)
		_task = {}
		turns += 1
