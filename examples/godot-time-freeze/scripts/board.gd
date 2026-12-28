class_name Board extends Node3D
# What the player reads: the task on a board over the stage, and one line over the vase.

var _title := _label(58, Color(1, 1, 1))
var _body := _label(38, Color(0.75, 0.86, 0.92))
var _numbers := _label(25, Color(0.4, 0.75, 0.88))
var _over := _label(80, Color(1, 0.35, 0.5))
var _button := _label(40, Color(1, 1, 1))


func _init(console: Node3D) -> void:
	var slab := MeshInstance3D.new()
	slab.mesh = BoxMesh.new()
	slab.mesh.size = Vector3(1.02, 0.6, 0.02)
	var paint := StandardMaterial3D.new()
	paint.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	paint.albedo_color = Color(0.1, 0.12, 0.14)
	slab.material_override = paint
	var holder := Node3D.new()
	holder.transform = Transform3D(Basis(Vector3.RIGHT, deg_to_rad(20)).scaled(Vector3.ONE * 1.5), Vector3(0, 2.75, -3.0))
	add_child(holder)
	holder.add_child(slab)
	var lines := [[_title, 0.2], [_body, 0.0], [_numbers, -0.235]]
	for line: Array in lines:
		line[0].position = Vector3(-0.46, line[1], 0.013)
		line[0].horizontal_alignment = HORIZONTAL_ALIGNMENT_LEFT
		holder.add_child(line[0])
	_over.position = Stage.vase_middle() + Vector3(0, 0.42, 0)
	_over.billboard = BaseMaterial3D.BILLBOARD_FIXED_Y
	_over.no_depth_test = true
	_over.render_priority = 10
	_over.outline_size = 16
	_over.outline_render_priority = 9
	add_child(_over)
	_button.transform = Transform3D(Basis(Vector3.RIGHT, deg_to_rad(-55)), Vector3(0, 0.9, -0.15))
	console.add_child(_button)


static func _label(size: int, color: Color) -> Label3D:
	var made := Label3D.new()
	made.font_size = size
	made.pixel_size = 0.0011
	made.outline_size = 0
	made.modulate = color
	made.line_spacing = 2
	made.alpha_cut = Label3D.ALPHA_CUT_DISABLED
	return made


# Has the font draw every letter the game writes.
func warm_up() -> void:
	for label: Label3D in [_title, _body, _numbers, _over, _button]:
		label.text = " !\"%&'(),-./0123456789:ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"


func show_task(title: String, body: String, color := Color.WHITE) -> void:
	_title.text = title
	_title.modulate = color
	_body.text = body


func show_over(text: String, is_good: bool) -> void:
	_over.text = text
	_over.modulate = Color(0.3, 1, 0.55) if is_good else Color(1, 0.35, 0.5)


func show_button(text: String) -> void:
	_button.text = text


func show_numbers(stats: Dictionary, step_ms: float, fps: float) -> void:
	_numbers.text = "%d of %d pieces loose   %d chips\nphysics %.1f ms   %.0f frames a second" % [stats.loose, stats.pieces, stats.crumbs, step_ms, fps]
