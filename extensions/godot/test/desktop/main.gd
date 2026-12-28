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
	# A previous game may have populated the user data cache. Check this export's own PCK too.
	if FileAccess.get_file_as_string("res://addons/crossbind/bin/data/probe.txt").strip_edges() != "42":
		push_error("Missing packaged data")
		get_tree().quit(1)
		return
	if probe.read_data() != 42:
		push_error("Missing native data")
		get_tree().quit(1)
		return
	print("CrossbindProbe.read_data() = 42")
	get_tree().quit()
