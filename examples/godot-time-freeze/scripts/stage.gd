class_name Stage extends Node3D
# Sets a level up: what stands in the room, in the physics core, and in the small copy on the table.

const MUZZLE := Vector3(0, 1.25, 0.55)
const PLATE_RADIUS := 0.25

var plates: Array[MeshInstance3D] = []
var drums: Array = [] # each drum's node and its place
var charge: Node3D
var rebar: Array[ShaderMaterial] = []
var _lab: Lab
var _debris: Debris
var _small := Node3D.new()


func _init(lab: Lab, debris: Debris) -> void:
	_lab = lab
	_debris = debris
	debris.model.add_child(_small)


func build(level: Dictionary) -> void:
	for old: Node in get_children() + _small.get_children():
		old.queue_free()
	plates.clear()
	drums.clear()
	rebar.clear()
	charge = null
	_debris.clear()
	var core := _debris.core
	for box: Array in Lab.boxes():
		core.add_box(box[0], box[1])
	var broken := []
	for at: Vector3 in level.walls:
		broken.append(["wall", _at(at), false])
		_put("wall_frame", _at(at))
		_box(at + Vector3(0, 2.89, 0), Vector3(2.36, 0.08, 0.13))
		for side: float in [-1.0, 1.0]:
			_box(at + Vector3(side * 2.29, 1.48, 0), Vector3(0.08, 1.48, 0.13))
		var steel := MeshInstance3D.new()
		steel.mesh = _lab.prop_mesh("rebar")
		steel.position = at
		steel.material_override = _lab.shader_material(preload("res://shaders/rebar.gdshader"))
		steel.extra_cull_margin = 1
		rebar.append(steel.material_override)
		add_child(steel)
	for at: Vector3 in level.pillars:
		broken.append(["pillar", _at(at), false])
	for at: Vector3 in level.panes:
		broken.append(["pane", _at(at), false])
		_put("pane_frame", _at(at))
		for side: float in [-1.0, 1.0]:
			_box(at + Vector3(side * 0.825, 1.12, 0), Vector3(0.025, 1.12, 0.03))
	_put("pedestal", _at(Levels.VASE_AT))
	_box(Levels.VASE_AT + Vector3(0, 0.5, 0), Vector3(0.17, 0.5, 0.17))
	broken.append(["vase", _at(Levels.VASE_AT + Vector3.UP), true])
	for target: Array in level.plates:
		var facing := Transform3D(Basis(Quaternion(Vector3.UP, target[1])) if target[1] != Vector3.UP else Basis.IDENTITY, target[0])
		core.add_plate(facing, PLATE_RADIUS)
		plates.append(_put("plate", facing))
	for at: Vector3 in level.drums:
		core.add_drum(_at(at + Vector3(0, 0.44, 0)), 0.28, 0.42)
		drums.append([_put("drum", _at(at)), at + Vector3(0, 0.44, 0)])
	var standing := {}
	for turret: Array in level.turrets:
		if not standing.has(turret[0]):
			standing[turret[0]] = _put("turret", _turret_at(turret[0]))
			_box(turret[0] + Vector3(0, 0.45, 0), Vector3(0.08, 0.45, 0.08))
	if level.charge != null:
		charge = _put("charge", _at(level.charge))
	_debris.build(broken)


# Takes away what blew up, and its shadow.
static func remove(prop: Node3D) -> void:
	prop.visible = false
	prop.get_meta("cast").visible = false


static func vase_middle() -> Vector3:
	return Levels.VASE_AT + Vector3(0, 1.19, 0)


# Where a turret's shot starts and the way it flies.
static func shot_of(at: Vector3) -> Array:
	var from := _turret_at(at) * MUZZLE
	return [from, (vase_middle() - from).normalized()]


static func _turret_at(at: Vector3) -> Transform3D:
	var to := vase_middle() - at
	return Transform3D(Basis(Vector3.UP, atan2(to.x, to.z)), at)


static func _at(place: Vector3) -> Transform3D:
	return Transform3D(Basis.IDENTITY, place)


func _box(center: Vector3, half: Vector3) -> void:
	_debris.core.add_box(center, half)


func _put(prop: String, at: Transform3D) -> MeshInstance3D:
	var small := _lab.prop(prop, at)
	_small.add_child(small)
	var made := _lab.prop(prop, at)
	add_child(made)
	made.set_meta("cast", _lab.shadows.add_prop(made.mesh, at))
	return made
