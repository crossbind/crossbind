# The running game's side of crossbind godot dev: it takes the files the computer sends and starts its scene over.
extends Node


func _enter_tree() -> void:
	EngineDebugger.register_message_capture("crossbind", _take)
	EngineDebugger.send_message("crossbind:ready", [])


func _take(message: String, data: Array) -> bool:
	match message:
		"write":
			_write(_path(data[0]), data[1], data[2])
			EngineDebugger.send_message("crossbind:done", [])
		"remove":
			DirAccess.remove_absolute(_path(data[0]))
			EngineDebugger.send_message("crossbind:done", [])
		"restart":
			get_tree().reload_current_scene()
		_:
			return false
	return true


func _path(file: String) -> String:
	return ProjectSettings.globalize_path("res://" + file)


func _write(path: String, start: int, bytes: PackedByteArray) -> void:
	DirAccess.make_dir_recursive_absolute(path.get_base_dir())
	var file := FileAccess.open(path, FileAccess.WRITE if start == 0 else FileAccess.READ_WRITE)
	if file == null:
		push_error("crossbind: %s was not written: %s" % [path, error_string(FileAccess.get_open_error())])
		return
	file.seek(start)
	file.store_buffer(bytes)
