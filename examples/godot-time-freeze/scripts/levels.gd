class_name Levels
# What stands where. The player is at the origin and looks along -z.

const WALL_AT := Vector3(0, 0, -5.2)
const VASE_AT := Vector3(0, 0, -1.7)
const CHARGE_AT := Vector3(0, 0, -6.1)

const ALL: Array[Dictionary] = [
	{
		title = "1  BREACH",
		goal = "Save the vase.\nStop time after the blast,\nthen push away what glows.",
		walls = [WALL_AT], pillars = [], panes = [], drums = [], plates = [], turrets = [],
		charge = CHARGE_AT, freeze_seconds = 60.0,
	},
	{
		title = "2  CROSSFIRE",
		goal = "Hit all three targets.\nTake a bullet out of the air\nand point it.",
		walls = [], pillars = [], panes = [Vector3(-2.2, 0, -4.4), Vector3(0, 0, -4.4), Vector3(2.2, 0, -4.4)], drums = [],
		plates = [[Vector3(-3.6, 1.9, -2.9), Vector3.RIGHT], [Vector3(3.6, 1.9, -2.9), Vector3.LEFT], [Vector3(0, 3.05, -8.6), Vector3.BACK]],
		turrets = [[Vector3(-2.4, 0, -7.6), 0.0], [Vector3(0, 0, -7.9), 0.03], [Vector3(2.4, 0, -7.6), 0.06], [Vector3(-2.4, 0, -7.6), 0.1], [Vector3(2.4, 0, -7.6), 0.13]],
		charge = null, freeze_seconds = 75.0,
	},
	{
		title = "3  EVERYTHING",
		goal = "Save the vase and hit\nboth targets. Mind the drum.",
		walls = [WALL_AT], pillars = [Vector3(-3.05, 0, -4.1), Vector3(3.05, 0, -4.1)], panes = [Vector3(-1.4, 0, -3.3), Vector3(1.4, 0, -3.3)],
		drums = [Vector3(2.75, 0, -6.6)],
		plates = [[Vector3(-3.6, 2.1, -2.2), Vector3.RIGHT], [Vector3(3.6, 2.1, -2.2), Vector3.LEFT]],
		turrets = [[Vector3(-3.1, 0, -5.6), 0.05], [Vector3(3.1, 0, -5.6), 0.08], [Vector3(-3.1, 0, -5.6), 0.14]],
		charge = CHARGE_AT, freeze_seconds = 90.0,
	},
]
