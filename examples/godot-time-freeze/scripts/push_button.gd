class_name PushButton extends Node3D
# The console's big button. A hand pushes the cap down, as on a real one.

signal pressed

const TRAVEL := 0.035
const REACH := 0.085

var is_live := true
var _cap: MeshInstance3D
var _depth := 0.0
var _is_down := false


func _init(cap: MeshInstance3D) -> void:
	_cap = cap
	add_child(cap)


func update(delta: float, hands: Hands) -> void:
	var pushed := 0.0
	for index in 2:
		if not hands.sides[index].is_tracked:
			continue
		for point in hands.points(index):
			var at := to_local(point)
			if Vector2(at.x, at.z).length() < REACH and at.y > -0.06:
				pushed = maxf(pushed, 0.062 - at.y)
	_depth = minf(TRAVEL, pushed) if pushed > _depth else move_toward(_depth, clampf(pushed, 0, TRAVEL), delta * 0.25)
	_cap.position.y = -_depth
	if _depth > TRAVEL * 0.8 and not _is_down:
		_is_down = true
		if is_live:
			for index in 2:
				hands.buzz(index, 0.8)
			pressed.emit()
	elif _depth < TRAVEL * 0.4:
		_is_down = false
