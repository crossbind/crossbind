#pragma once

#include <godot_cpp/core/class_db.hpp>
#include <godot_cpp/godot.hpp>

// crossbind's entry calls these at each level from SCENE up; the project defines both. C linkage makes a definition with
// another signature fail to compile.
extern "C" {
void crossbind_initialize(godot::ModuleInitializationLevel level);
void crossbind_uninitialize(godot::ModuleInitializationLevel level);
}
