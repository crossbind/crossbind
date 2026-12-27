extends Node


func _ready() -> void:
	if not ClassDB.can_instantiate("CrossbindProbe"):
		push_error("Missing CrossbindProbe")
		get_tree().quit(1)
		return
	var probe = ClassDB.instantiate("CrossbindProbe")
	if probe.add(17, 25) != 42:
		push_error("Unexpected native result")
		get_tree().quit(1)
		return
	print("CrossbindProbe.add(17, 25) = 42")
	if probe.read_data() != 42:
		push_error("Missing native data")
		get_tree().quit(1)
		return
	print("CrossbindProbe.read_data() = 42")
	get_tree().quit()
