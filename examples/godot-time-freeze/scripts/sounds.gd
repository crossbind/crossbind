class_name Sounds extends Node3D
# Everything that belongs to the scene slows down with it; the glove and the console keep the player's time.

const VOICES := 20
const NAMES := ["blast", "concrete", "glass", "shatter", "vase", "shot", "plate", "metal", "freeze", "resume", "click", "win", "lose", "ticks"]

var flow := 1.0
var _streams := {}
var _scene: Array[AudioStreamPlayer3D] = []
var _pitches: Array[float] = []
var _own := AudioStreamPlayer.new()
var _still := AudioStreamPlayer.new()
var _next := 0


func _init() -> void:
	for sound: String in NAMES:
		_streams[sound] = load("res://assets/sounds/%s.wav" % sound)
	for i in VOICES:
		var voice := AudioStreamPlayer3D.new()
		voice.unit_size = 4
		voice.max_db = 6
		_scene.append(voice)
		_pitches.append(1.0)
		add_child(voice)
	add_child(_own)
	_own.max_polyphony = 4
	var still: AudioStreamWAV = load("res://assets/sounds/still.wav")
	still.loop_mode = AudioStreamWAV.LOOP_FORWARD
	still.loop_end = int(still.get_length() * still.mix_rate)
	_still.stream = still
	_still.volume_db = -80
	add_child(_still)


func own(sound: String, volume := 0.0) -> void:
	_own.stream = _streams[sound]
	_own.volume_db = volume
	_own.play()


func at(sound: String, place: Vector3, strength := 1.0) -> void:
	var voice := _next
	# A loud voice still speaking is not cut off by a pebble.
	if _scene[voice].playing and strength < 0.4:
		return
	_next = (_next + 1) % VOICES
	_pitches[voice] = randf_range(0.86, 1.14)
	_scene[voice].stream = _streams[sound]
	_scene[voice].position = place
	_scene[voice].volume_db = linear_to_db(clampf(strength, 0.05, 1.5))
	_scene[voice].pitch_scale = maxf(0.05, _pitches[voice] * flow)
	_scene[voice].play()


func update(now: float, delta: float) -> void:
	flow = now
	for i in VOICES:
		if _scene[i].playing:
			_scene[i].stream_paused = now < 0.02
			_scene[i].pitch_scale = maxf(0.05, _pitches[i] * lerpf(now, 1.0, 0.12))
		elif _scene[i].stream_paused and now >= 0.02:
			_scene[i].stream_paused = false
	if not _still.playing:
		_still.play()
	_still.volume_db = move_toward(_still.volume_db, -14.0 if now < 0.1 else -60.0, delta * 90)
