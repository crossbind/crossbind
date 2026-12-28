extends Node


func _ready() -> void:
	# UIKit keeps the process alive, and a release template can omit stdout.
	# Save the actual return values so the simulator test can check both calls.
	var results = {"platform": OS.get_name(), "registered": ClassDB.can_instantiate("CrossbindProbe")}
	if results.registered:
		var probe = ClassDB.instantiate("CrossbindProbe")
		results.add = probe.add(17, 25)
		results.read_data = probe.read_data()
	var report = FileAccess.open("user://crossbind-result.json", FileAccess.WRITE)
	if report:
		report.store_string(JSON.stringify(results))
		report.close()
	print(JSON.stringify(results))
	get_tree().quit(0 if results.get("add") == 42 and results.get("read_data") == 42 else 1)
