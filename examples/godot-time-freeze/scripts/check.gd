class_name Check extends Node
# Plays the game by itself: `-- --check` proves that each level can be lost and won, `-- --pictures=<folder>` also keeps
# what the player would see. `--level=2` takes one level only,
# and `--live` lets frames run ahead of the physics, as in a player's game.

const RUNS := [[0, false, false], [0, true, true], [1, false, false], [1, true, true], [2, false, false], [2, true, true]] # level, plays, wins
const STOP_AT := 0.2 # scene seconds
const LONGEST := 90.0
const SHOULDER := Vector3(0.18, 1.4, 0.27) # a player's right one

var _game: Node3D
var _robot := Robot.new()
var _pictures := ""
var _runs := RUNS
var _run := 0
var _clock := 0.0
var _done := 0.0
var _taken := {}
var _failed := 0
var _is_steady := true


static func attach(game: Node3D) -> void:
	var folder := ""
	var is_wanted := false
	var only := 0
	var is_steady := true
	for argument in OS.get_cmdline_user_args():
		is_wanted = is_wanted or argument == "--check" or argument.begins_with("--pictures=")
		if argument.begins_with("--pictures="):
			folder = argument.trim_prefix("--pictures=")
		if argument.begins_with("--level="):
			only = int(argument.trim_prefix("--level="))
		is_steady = is_steady and argument != "--live"
	if not is_wanted:
		return
	var check := Check.new()
	check._game = game
	check._pictures = folder
	check._is_steady = is_steady
	check._runs = RUNS.filter(func(run: Array) -> bool: return (only == 0 or run[0] == only - 1) and (folder.is_empty() or run[1]))
	game.add_child(check)


func _ready() -> void:
	for old: Node in _game.get_children():
		if old is Desktop:
			old.queue_free()
	_game.hands.puppets = [_robot.other, _robot.hand]
	process_priority = -1
	_game.is_waiting = _is_steady


func _process(delta: float) -> void:
	if _game._warm_up != null:
		return
	var run: Array = _runs[_run]
	_clock += delta
	_robot.other.time = false
	if _clock > LONGEST:
		return _finish_run("took over %d seconds in state %d, %s" % [LONGEST, _game.state, _game.debris.stats])
	if _game.level != run[0] and _game.state == 0:
		_game.start_level(run[0])
	match _game.state:
		0: # ready
			_picture("ready", _clock > 0.6)
			if _clock > 0.8:
				_robot.press_button(_game.button.global_position)
		1:
			_robot.rest()
		2: # running
			_play(delta, run)
		3: # over
			_done += delta
			_picture("result", _done > 1.2)
			if _done > 1.5:
				var problem := "" if _game.is_won == run[2] else "ended %s, vase %s, %d targets aimed at, %d hit" % ["won" if _game.is_won else "lost", "whole" if _game._is_vase_whole else "broken", _robot.aimed, _game._hits]
				_finish_run(problem)


func _play(delta: float, run: Array) -> void:
	_picture("blast", _game.scene_seconds > 0.09)
	if not run[1]:
		return
	if not _game.is_stopped and _game.energy == 1.0 and _game.scene_seconds > STOP_AT:
		_robot.other.time = true
	elif _game.is_stopped and _game._since_change > 0.8:
		_picture("stopped", true)
		if _robot.work(delta, _game.debris, Levels.ALL[_game.level].plates, _game.hands.global_transform * SHOULDER):
			_picture("cleared", true)
			if _game._since_change > 1.0 and _taken.get("cleared", 0) != Engine.get_process_frames():
				_robot.other.time = true
	elif not _game.is_stopped and _game.energy < 1.0:
		_picture("after", _game._settled > 0.25)


func _finish_run(problem: String) -> void:
	var run: Array = _runs[_run]
	print("%s level %d %s: %d pieces loose, %d pushes, %d bullets turned, %.0f s stopped%s" % [
		"FAILED" if problem else "ok", run[0] + 1, "played" if run[1] else "watched", _game.debris.stats.loose, _robot.pushes, _robot.turns,
		(1.0 - _game.energy) * Levels.ALL[run[0]].freeze_seconds, ": " + problem if problem else ""])
	_failed += int(not problem.is_empty())
	_run += 1
	_clock = 0.0
	_done = 0.0
	_taken = {}
	_robot = Robot.new()
	_game.hands.puppets = [_robot.other, _robot.hand]
	if _run >= _runs.size():
		print("Time Freeze Lab check %s" % ("failed" if _failed else "passed"))
		get_tree().quit(int(_failed > 0))
		return
	_game.start_level(_runs[_run][0])


func _picture(moment: String, is_due: bool) -> void:
	if _pictures.is_empty() or not is_due or _taken.has(moment):
		return
	_taken[moment] = Engine.get_process_frames()
	var file := _pictures.path_join("%d-%s.png" % [_game.level + 1, moment])
	await RenderingServer.frame_post_draw
	get_viewport().get_texture().get_image().save_png(file)
