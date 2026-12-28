class_name Robot extends RefCounted
# Plays the game with a hand of its own, as a person does: the elbow bent, the wrist pointing. It moves the same joints a
# player moves, for the check without a headset.

const BENT := Vector3(0.04, -0.2, -0.24) # from the shoulder to the hand
const REACH_SECONDS := 0.5
const SWEEP_SECONDS := 0.5
const SWEEP := 0.18 # radians to each side
const TURN := 6.0 # 1/s
const AIMED := 0.02 # radians
const PATIENCE := 2.5
const LIFT := 0.3 # out of the way of what flies around it

var hand := {palm = Transform3D(Basis.IDENTITY, Vector3(0.25, 1.1, -0.35)), grab = false, time = false}
var other := {palm = Transform3D(Basis.IDENTITY, Vector3(-0.25, 1.1, -0.35)), grab = false, time = false}
var pushes := 0
var turns := 0
var aimed := 0 # targets that a bullet flies to
var _task: Dictionary
var _tries := {}
var _clock := 0.0


func press_button(at: Vector3) -> void:
	hand.palm = Transform3D(Basis.IDENTITY, at + Vector3(0, 0.02, 0.05))


func rest() -> void:
	hand.palm = Transform3D(Basis(Vector3.RIGHT, -PI / 2), Vector3(0.25, 1.1, -0.05)) # points at the floor
	hand.grab = false


# One step of the work in frozen time. True once nothing is left to do.
func work(delta: float, debris: Debris, plates: Array, shoulder: Vector3) -> bool:
	_clock += delta
	if _task.is_empty():
		rest()
		if _clock < 0.15:
			return false
		_task = _next(debris, plates)
		_clock = 0.0
		return _task.is_empty()
	if _task.has("plate"):
		_turn_bullet(delta, debris.core.bullets(), shoulder)
	else:
		_sweep(shoulder)
	return false


func _next(debris: Debris, plates: Array) -> Dictionary:
	var bullets: PackedFloat32Array = debris.core.bullets()
	var free := range(plates.size())
	for i in bullets.size() / 16:
		free.erase(int(bullets[i * 16 + 12]) - 1)
	aimed = plates.size() - free.size()
	for i in bullets.size() / 16:
		var is_done := bullets[i * 16 + 12] > 0.5 or bullets[i * 16 + 14] > 0.5 or _nose(bullets, i).y > 0.5
		if is_done:
			continue
		var tried: int = _tries.get(i, 0)
		_tries[i] = tried + 1
		if tried < free.size():
			return {bullet = i, plate = plates[free[tried]][0]}
		# It reaches none of them: up into the ceiling with it.
		return {bullet = i, plate = _place(bullets, i) + Vector3(0, 1.5, -0.7)}
	var threats: PackedVector3Array = debris.core.threats()
	if threats.is_empty():
		return {}
	pushes += 1
	return {at = threats[0], side = -1.0 if threats[0].x < Levels.VASE_AT.x else 1.0}


func _place(bullets: PackedFloat32Array, i: int) -> Vector3:
	return Vector3(bullets[i * 16 + 3], bullets[i * 16 + 7], bullets[i * 16 + 11])


func _nose(bullets: PackedFloat32Array, i: int) -> Vector3:
	return Vector3(bullets[i * 16 + 1], bullets[i * 16 + 5], bullets[i * 16 + 9]).normalized()


func _sweep(shoulder: Vector3) -> void:
	var share := clampf((_clock - 0.1) / SWEEP_SECONDS, 0, 1)
	_point(shoulder + BENT, _task.at, _task.side * SWEEP * (1 - 2 * share))
	if share >= 1.0:
		_finish()


func _point(from: Vector3, at: Vector3, aside: float) -> void:
	hand.palm = Transform3D(Basis.looking_at((at - from).rotated(Vector3.UP, aside)), from)


# Points at the bullet, takes it, and turns the hand until the bullet looks at the plate.
func _turn_bullet(delta: float, bullets: PackedFloat32Array, shoulder: Vector3) -> void:
	var at := _place(bullets, _task.bullet)
	if _clock < REACH_SECONDS:
		_point(shoulder + BENT, at, 0.0)
		return
	if not hand.grab:
		hand.grab = true
		_task.height = hand.palm.origin.y + LIFT
	if _clock < REACH_SECONDS + 0.1:
		return
	var turn := Quaternion(_nose(bullets, _task.bullet), (_task.plate - at).normalized())
	if (turn.get_angle() < AIMED and hand.palm.origin.y >= _task.height) or _clock > PATIENCE:
		turns += 1
		_finish()
		return
	hand.palm.origin.y = move_toward(hand.palm.origin.y, _task.height, delta * 0.8)
	hand.palm.basis = Basis(Quaternion.IDENTITY.slerp(turn, minf(1, delta * TURN))) * hand.palm.basis


func _finish() -> void:
	hand.grab = false
	_task = {}
	_clock = 0.0
