@tool
extends EditorExportPlugin

# The options crossbind sets over the preset's for one export, as JSON in CROSSBIND_GODOT_OVERRIDES.
const OVERRIDES = "CROSSBIND_GODOT_OVERRIDES"
# The libraries' data, which the GDExtension copies out: Godot puts only resources into the PCK unless told.
const DATA = "res://addons/crossbind/bin/data/"


func _get_name() -> String:
	return "crossbind"


# Godot asks a plugin's overrides only of one that supports the platform.
func _supports_platform(_platform: EditorExportPlatform) -> bool:
	return true


func _get_export_options_overrides(_platform: EditorExportPlatform) -> Dictionary:
	var text := OS.get_environment(OVERRIDES)
	if text.is_empty():
		return {}
	var overrides = JSON.parse_string(text)
	if not overrides is Dictionary:
		push_error("crossbind: %s is no JSON object: %s" % [OVERRIDES, text])
		return {}
	# JSON reads numbers as floats. Godot's version code and XR options require integers.
	for key in overrides:
		if overrides[key] is float and overrides[key] == int(overrides[key]):
			overrides[key] = int(overrides[key])
	return overrides


func _export_begin(_features: PackedStringArray, _is_debug: bool, _path: String, _flags: int) -> void:
	if DirAccess.dir_exists_absolute(DATA):
		_add_files(DATA)


# Every file the build listed, hidden ones too.
func _add_files(folder: String) -> void:
	var dir := DirAccess.open(folder)
	dir.include_hidden = true
	for file in dir.get_files():
		add_file(folder + file, FileAccess.get_file_as_bytes(folder + file), false)
	for child in dir.get_directories():
		_add_files(folder + child + "/")
