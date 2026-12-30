extends Node
# Gives the engine the game's files before any other script of the game runs, and then what the engine looked for in them
# as it started.

const PACK := "user://godot/game.pck"


func _init() -> void:
	if not FileAccess.file_exists(PACK):
		return
	if not ProjectSettings.load_resource_pack(PACK):
		push_error("crossbind: %s is no pack this engine opens." % PACK)
		return
	var buses := _of("audio/buses/default_bus_layout")
	if buses:
		AudioServer.set_bus_layout(buses)
	for file: String in ProjectSettings.get_setting("internationalization/locale/translations", []):
		if ResourceLoader.exists(file):
			TranslationServer.add_translation(load(file))


func _enter_tree() -> void:
	var window := get_window()
	window.theme = _of("gui/theme/custom")
	window.world_3d.fallback_environment = _of("rendering/environment/defaults/default_environment")


func _of(setting: String) -> Resource:
	var file: String = ProjectSettings.get_setting(setting, "")
	return load(file) if file and ResourceLoader.exists(file) else null
