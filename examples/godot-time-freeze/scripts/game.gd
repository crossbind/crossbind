extends Node3D
# One level after the other: the button, the blast, time stopped by hand, and what became of the vase.

enum State { READY, COUNTDOWN, RUNNING, RESULT }

const BLAST_REACH := 2.25
const BLAST_SPEED := 13.0
const DRUM_SOUND := 1.2
const BULLET_SPEED := 22.0
const SLOW := 0.1 # the blast starts this slow, so that there is time to stop it
const SLOW_SECONDS := 3.6
const EASY := 0.4 # and runs on at this for a moment
const EASY_SECONDS := 0.9
const COUNTDOWN := 1.0
const SETTLED := 2.8 # scene seconds after which nothing more will happen
const AFTER_BREAK := 1.3
const MODEL_SCALE := 0.11
const CONSOLE_AT := Vector3(0.48, 0, -0.52)
const TABLE_AT := Vector3(-1.05, 0, -0.45)

var level := 0
var state := State.READY
var is_stopped := false
var is_won := false
var is_waiting := false # for the scene in each frame, so that the check plays the same every time
var energy := 1.0
var scene_seconds := 0.0 # since the blast
var lab: Lab
var debris: Debris
var stage: Stage
var hands: Hands
var sounds: Sounds
var quality: Quality
var board: Board
var button: PushButton
var _console := Node3D.new()
var _blasts: Array[Blast] = []
var _shots: Array = []
var _clock := 0.0
var _since_change := 0.0
var _last_flow := 1.0
var _is_vase_whole := true
var _hits := 0
var _model_second := 0.0
var _warm_up: WarmUp
var _is_seen := true # false until the headset shows the game
var _owed := 0.0 # what the scene has not been given yet

@onready var _head: XRCamera3D = $Rig/Head


func _ready() -> void:
	lab = Lab.new()
	add_child(lab)
	debris = Debris.new(lab)
	if debris.core == null:
		get_tree().quit(1)
		return
	add_child(debris)
	stage = Stage.new(lab, debris)
	add_child(stage)
	var controllers: Array[XRController3D] = [$Rig/Left, $Rig/Right]
	hands = Hands.new(lab, $Rig, _head, controllers)
	hands.time_pressed.connect(_switch_time)
	add_child(hands)
	sounds = Sounds.new()
	add_child(sounds)
	quality = Quality.new()
	quality.changed.connect(_take_quality)
	add_child(quality)
	_furnish()
	_start_view()
	start_level(0)
	board.warm_up()
	_warm_up = WarmUp.new(lab, debris, _head, start_level)
	add_child(_warm_up)
	Check.attach(self)


func _furnish() -> void:
	_console.position = CONSOLE_AT
	_console.rotation.y = deg_to_rad(-24)
	add_child(_console)
	_console.add_child(lab.prop("console"))
	button = PushButton.new(lab.prop("button"))
	button.position = Vector3(0, 0.86, 0.02)
	button.pressed.connect(_press)
	_console.add_child(button)
	var table := lab.prop("table", Transform3D(Basis(Vector3.UP, deg_to_rad(62)), TABLE_AT))
	add_child(table)
	for i in table.mesh.get_surface_count():
		if table.mesh.surface_get_material(i).resource_name == "screen":
			table.set_surface_override_material(i, lab.shader_material(preload("res://shaders/table.gdshader")))
	lab.shadows.add_prop(table.mesh, table.transform, true)
	lab.shadows.add_prop(lab.prop_mesh("console"), _console.transform, true)
	debris.model.transform = table.transform * Transform3D(Basis.from_scale(Vector3.ONE * MODEL_SCALE), Vector3(0, 0.823, 3.9 * MODEL_SCALE))
	add_child(debris.model)
	board = Board.new(_console)
	add_child(board)


func _start_view() -> void:
	var xr := XRServer.find_interface("OpenXR") as OpenXRInterface
	RenderingServer.viewport_set_measure_render_time(get_viewport().get_viewport_rid(), true)
	if xr and xr.is_initialized():
		DisplayServer.window_set_vsync_mode(DisplayServer.VSYNC_DISABLED)
		get_viewport().use_xr = true
		# The steadiest rate every Quest has: a frame gets 13.9 ms.
		_is_seen = false
		xr.session_visible.connect(func() -> void: _is_seen = true)
		xr.session_focussed.connect(func() -> void: _is_seen = true)
		xr.session_begun.connect(func() -> void:
			xr.display_refresh_rate = 72.0
			xr.set_cpu_level(OpenXRInterface.PERF_SETTINGS_LEVEL_SUSTAINED_HIGH)
			xr.set_gpu_level(OpenXRInterface.PERF_SETTINGS_LEVEL_SUSTAINED_HIGH)
			quality.refresh = 72.0)
		quality.open_log(str(xr.get_system_info().get("XRRuntimeName", "OpenXR")))
		return
	quality.refresh = 60.0
	quality.open_log("desktop")
	_head.position = Vector3(0, 1.62, 0.25)
	_head.rotation_degrees.x = -8
	var desktop := Desktop.new()
	desktop.hands = hands
	desktop.camera = _head
	desktop.console = _console
	add_child(desktop)


func start_level(number: int) -> void:
	level = number % Levels.ALL.size()
	state = State.READY
	is_stopped = false
	is_won = false
	energy = 1.0
	scene_seconds = 0.0
	_clock = 0.0
	_is_vase_whole = true
	_hits = 0
	_shots.clear()
	for blast in _blasts:
		if is_instance_valid(blast):
			blast.queue_free()
	_blasts.clear()
	stage.build(Levels.ALL[level])
	debris.core.set_flow(1.0)
	quality.start_level()
	_take_quality(quality.current())
	board.show_task(Levels.ALL[level].title, Levels.ALL[level].goal)
	board.show_over("", true)
	board.show_button("DETONATE")
	button.is_live = true


func _take_quality(step: Dictionary) -> void:
	debris.core.finish()
	debris.set_quality(step)
	lab.set_shadows(step.shadow)


func _press() -> void:
	sounds.own("click")
	if state == State.READY:
		state = State.COUNTDOWN
		_clock = 0.0
		button.is_live = false
		board.show_button("")
		sounds.own("ticks", -8)
	elif state == State.RESULT:
		start_level(level + 1 if is_won else level)


func _detonate() -> void:
	var now: Dictionary = Levels.ALL[level]
	state = State.RUNNING
	scene_seconds = 0.0
	_since_change = 0.0
	debris.core.set_flow(SLOW)
	_shots = now.turrets.duplicate()
	if now.charge != null:
		var at: Vector3 = now.charge + Vector3(0, 1.3, 0.2)
		debris.core.explode(at, BLAST_REACH, BLAST_SPEED)
		_add_blast(at, Vector3(0, 0.1, 1))
		Stage.remove(stage.charge)
	board.show_task("STOP TIME", "Squeeze the left grip,\nor close your left hand.", Color(1, 0.6, 0.25))


func _add_blast(at: Vector3, forward: Vector3) -> void:
	var blast := Blast.new(lab, at, forward, quality.current().dust)
	_blasts.append(blast)
	add_child(blast)
	sounds.at("blast", at, 1.5)


func _switch_time() -> void:
	if state != State.RUNNING or (not is_stopped and energy <= 0):
		return
	is_stopped = not is_stopped
	_since_change = 0.0
	debris.core.finish()
	debris.core.set_flow(0.0 if is_stopped else EASY)
	sounds.own("freeze" if is_stopped else "resume")
	for index in 2:
		hands.buzz(index, 0.6)
	if is_stopped:
		_fire(INF) # one that came only later would break the word "clear"
		board.show_task(Levels.ALL[level].title, Levels.ALL[level].goal + "\nPoint at it: your hand flies there.\nThe same squeeze lets time go.")


func _process(delta: float) -> void:
	if _warm_up != null:
		_begin(delta)
		return
	var core := debris.core
	quality.frame(delta, debris.stats, level, State.keys()[state] if not is_stopped else "STOPPED", state == State.RUNNING, core.is_busy())
	# The head never waits for the scene: when a step takes longer than a frame, the last picture of it stays.
	if core.is_busy() and not is_waiting:
		_owed += delta
		return
	core.finish()
	debris.update()
	delta += _owed
	_owed = 0.0
	var flow: float = debris.stats.flow
	hands.reach_share = 1.0 - smoothstep(0.0, 0.1, flow) if state == State.RUNNING else 0.0
	hands.targets = _targets() if is_stopped else PackedVector3Array()
	for index in 2:
		hands.sides[index].is_holding = core.is_holding(index)
	hands.update(delta, energy)
	for index in 2:
		var side := hands.sides[index]
		core.set_hand(index, side.is_tracked and is_stopped, side.is_grabbing, side.palm, hands.points(index), side.size)
	_console.position.y = clampf(_head.global_position.y - 0.76, 0.55, 0.98) - 0.86
	button.update(delta, hands)
	_hear(core.events())
	_advance(delta, delta * flow)
	sounds.update(flow, delta)
	board.show_numbers(debris.stats, quality.step_ms, quality.fps)
	core.begin(delta)


func _targets() -> PackedVector3Array:
	var out: PackedVector3Array = debris.core.threats()
	var bullets: PackedFloat32Array = debris.core.bullets()
	for i in range(0, bullets.size(), 16):
		if bullets[i + 14] < 0.5: # not spent
			out.append(Vector3(bullets[i + 3], bullets[i + 7], bullets[i + 11]))
	return out


# The first frames: nothing of the scene moves yet.
func _begin(delta: float) -> void:
	hands.reach_share = 1.0 # the beam too is drawn once
	hands.update(delta, energy)
	if not _is_seen or not _warm_up.advance(delta):
		return
	_warm_up.queue_free()
	_warm_up = null


func _advance(delta: float, passed: float) -> void:
	_clock += delta
	_since_change += delta
	if state == State.COUNTDOWN and _clock > COUNTDOWN:
		_detonate()
	elif state == State.RUNNING:
		scene_seconds += passed
		_run(delta, passed)
	elif state == State.RESULT:
		_show_model(delta)
	for i in stage.plates.size():
		var plate := stage.plates[i]
		plate.scale = plate.scale.lerp(Vector3.ONE, minf(1, delta * 6))


func _run(delta: float, passed: float) -> void:
	var core := debris.core
	_fire(scene_seconds)
	for blast in _blasts:
		if is_instance_valid(blast):
			blast.advance(passed)
	for steel in stage.rebar:
		steel.set_shader_parameter("bend", smoothstep(0.0, 0.12, scene_seconds))
	if is_stopped:
		energy -= delta / float(Levels.ALL[level].freeze_seconds)
		var threats: int = debris.stats.threats
		board.show_over("%d will hit" % threats if threats > 0 else "clear", threats == 0)
		if energy <= 0:
			_switch_time()
		return
	board.show_over("", true)
	# From slow, or from a stop, to full speed.
	if _since_change > (SLOW_SECONDS if energy == 1.0 else EASY_SECONDS):
		core.set_flow(1.0)
	_last_flow = debris.stats.flow
	_settle(passed)


var _settled := 0.0


func _fire(until: float) -> void:
	while not _shots.is_empty() and _shots[0][1] <= until:
		var shot := Stage.shot_of(_shots.pop_front()[0])
		debris.core.fire(shot[0], shot[1], BULLET_SPEED)


func _settle(passed: float) -> void:
	if _since_change < 0.05:
		_settled = 0.0
	_settled += passed
	var are_all_hit := _hits == stage.plates.size()
	if not _is_vase_whole:
		if _settled > AFTER_BREAK:
			_end(false, "THE VASE IS GONE", "Look at it on the table,\nthen try again.")
	elif _settled > SETTLED:
		if are_all_hit:
			_end(true, "WELL DONE", "The vase stands.\nLook at it on the table.")
		else:
			_end(false, "%d OF %d TARGETS" % [_hits, stage.plates.size()], "The vase stands, but not\nevery target was hit.")


func _end(won: bool, title: String, body: String) -> void:
	state = State.RESULT
	is_won = won
	_model_second = 0.0
	debris.model.visible = debris.core.replay_seconds() > 0
	board.show_task(title, body, Color(0.35, 1, 0.6) if won else Color(1, 0.5, 0.25))
	board.show_button("NEXT" if won else "AGAIN")
	button.is_live = true
	sounds.own("win" if won else "lose", -4)


func _show_model(delta: float) -> void:
	if not debris.model.visible:
		return
	var length: float = debris.core.replay_seconds()
	_model_second = fmod(_model_second + delta * 0.7, length + 1.2)
	debris.show_model(minf(_model_second, length))


# The kinds are Event::Kind of sim/world.hpp, in its order.
func _hear(events: Array) -> void:
	for event: Array in events:
		var at: Vector3 = event[1]
		var strength: float = event[2]
		match int(event[0]):
			0: sounds.at("concrete", at, 0.15 + strength * 0.7)
			1: sounds.at("glass", at, 0.1 + strength * 0.4)
			2: sounds.at("metal", at, strength)
			3: sounds.at("shatter", at, 0.9)
			4:
				_is_vase_whole = false
				_settled = 0.0
				sounds.at("vase", at, 1.4)
			5:
				_hits += 1
				_settled = 0.0
				stage.plates[event[3]].scale = Vector3(1.35, 1.35, 1.35)
				var lit := lab.shader_material(Lab.PROP_SHADER)
				lit.set_shader_parameter("tint", Color(0.05, 0.5, 0.2))
				lit.set_shader_parameter("glow", Color(0.05, 0.85, 0.3))
				lit.set_shader_parameter("glow_strength", 0.6)
				stage.plates[event[3]].material_override = lit
				sounds.at("plate", at, 1.2)
			6:
				Stage.remove(stage.drums[event[3]][0])
				_settled = 0.0
				_add_blast(at, Vector3(0, 0.6, 0.5))
			7: hands.buzz(event[3], strength)
			8: sounds.at("shot", at, 1.0)
