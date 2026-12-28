class_name Quality extends Node
# Keeps the headset's frame rate: it gives up chips first, then shadow and glass, and solid pieces last, never under 500.
# A blast that ran well earns one step back.
# It writes what it saw to frames.csv, for a look at a headset's numbers afterwards.

const STEPS := [
	{crumbs = 6000, dust = 1.0, shadow = true, glass = true, solid = 4096}, {crumbs = 3000, dust = 1.0, shadow = true, glass = true, solid = 4096},
	{crumbs = 1500, dust = 0.7, shadow = true, glass = true, solid = 4096}, {crumbs = 700, dust = 0.4, shadow = true, glass = true, solid = 4096},
	{crumbs = 700, dust = 0.4, shadow = false, glass = true, solid = 4096}, {crumbs = 700, dust = 0.4, shadow = false, glass = false, solid = 4096},
	{crumbs = 400, dust = 0.3, shadow = false, glass = false, solid = 700}, {crumbs = 400, dust = 0.3, shadow = false, glass = false, solid = 500},
]
const WINDOW := 72 # frames
const LATE := 1.35 # of a frame's time
const TOO_MANY := 0.12
const PAUSE := 1.5 # seconds a step gets to show its effect
const LOG_LIMIT := 20000 # lines

signal changed(step: Dictionary)

var step := 0
var refresh := 72.0
var fps := 0.0
var step_ms := 0.0 # the longest physics step of the last second
var log_path := ""
var _file: FileAccess
var _lines := 0
var _frames: Array[float] = []
var _rest := PAUSE
var _second := {time = 0.0, frames = 0, late = 0, held = 0, worst = 0.0, step_ms = 0.0}
var _total := 0.0
var _judged := 0 # frames since the level began
var _has_dropped := false


func current() -> Dictionary:
	return STEPS[step]


func start_level() -> void:
	if _judged >= WINDOW and not _has_dropped:
		step = maxi(0, step - 1)
	_judged = 0
	_has_dropped = false
	_frames.clear()


func open_log(headset: String) -> void:
	for folder: String in _folders():
		DirAccess.make_dir_recursive_absolute(folder)
		_file = FileAccess.open(folder.path_join("frames.csv"), FileAccess.WRITE)
		if _file != null:
			log_path = folder.path_join("frames.csv")
			break
	if _file == null:
		push_warning("No place for frames.csv: error %d" % FileAccess.get_open_error())
		return
	_file.store_line("# %s, %s, %.0f Hz, Godot %s" % [headset, RenderingServer.get_video_adapter_name(), refresh, Engine.get_version_info().string])
	_file.store_line("second,level,state,fps,late,held,worst_ms,physics_ms,cpu_ms,gpu_ms,loose,awake,crumbs,quality")


# On a headset, a folder a computer sees over USB.
func _folders() -> Array:
	var folders := []
	if OS.has_feature("android"):
		folders.append("/sdcard/Android/data/dev.crossbind.timefreeze/files")
	folders.append(OS.get_user_data_dir())
	return folders


func frame(delta: float, stats: Dictionary, level: int, state: String, is_judged: bool, is_scene_late: bool) -> void:
	var late := delta > LATE / refresh
	_total += delta
	_second.time += delta
	_second.frames += 1
	_second.late += int(late)
	_second.held += int(is_scene_late)
	_second.worst = maxf(_second.worst, delta * 1000)
	_second.step_ms = maxf(_second.step_ms, stats.step_ms)
	if _second.time >= 1:
		fps = _second.frames / _second.time
		step_ms = _second.step_ms
		_write(stats, level, state)
		_second = {time = 0.0, frames = 0, late = 0, held = 0, worst = 0.0, step_ms = 0.0}
	_rest -= delta
	if not is_judged:
		_frames.clear()
		return
	_judged += 1
	_frames.append(float(late))
	if _frames.size() < WINDOW or _rest > 0 or step == STEPS.size() - 1:
		return
	_frames = _frames.slice(-WINDOW)
	if _frames.reduce(func(sum: float, one: float) -> float: return sum + one, 0.0) / WINDOW > TOO_MANY:
		step += 1
		_has_dropped = true
		_rest = PAUSE
		_frames.clear()
		changed.emit(current())


func _write(stats: Dictionary, level: int, state: String) -> void:
	if _file == null or _lines >= LOG_LIMIT:
		return
	_lines += 1
	var view := get_viewport().get_viewport_rid()
	_file.store_line("%.0f,%d,%s,%.1f,%d,%d,%.1f,%.2f,%.2f,%.2f,%d,%d,%d,%d" % [
		_total, level + 1, state, fps, _second.late, _second.held, _second.worst, _second.step_ms, RenderingServer.viewport_get_measured_render_time_cpu(view),
		RenderingServer.viewport_get_measured_render_time_gpu(view), stats.loose, stats.awake, stats.crumbs, step])
	_file.flush() # a headset taken off ends the app without a word
