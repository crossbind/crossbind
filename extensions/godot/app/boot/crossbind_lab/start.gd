extends Node
# The first scene, which goes on to the game's, or without a game to the check. Where neither can show, the app closes
# instead of leaving a headset's user in the dark.

const CHECK := "res://crossbind_lab/check.tscn"
const FLAT := "--flat"


func _ready() -> void:
	var xr := XRServer.find_interface("OpenXR")
	if not OS.get_cmdline_user_args().has(FLAT) and not (xr and xr.is_initialized()):
		_close("OpenXR did not start")
		return
	_open.call_deferred(ProjectSettings.get_setting("crossbind/main_scene", CHECK))


func _open(scene: String) -> void:
	if get_tree().change_scene_to_file(scene) != OK:
		_close("%s did not open" % scene)


func _close(why: String) -> void:
	push_error("crossbind: %s." % why)
	get_tree().quit(1)
