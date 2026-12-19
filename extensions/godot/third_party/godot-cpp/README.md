# godot-cpp (vendored)

The C++ bindings of Godot's GDExtension interface. The Godot output compiles them with a project's native code into one
library per machine.

- Upstream: https://github.com/godotengine/godot-cpp
- Tag `10.0.1-stable`, commit `7d69bf214ce5f4bd2a75ce9047f606bdd536e679`, synced with Godot 4.8-stable (`6b1d9928d`)
- License: MIT, see `LICENSE.md`

Only what its CMake build reads is kept, copied with `git archive` of that commit: `CMakeLists.txt`, `cmake/`, the four
Python generators, `gdextension/` (the API of Godot 4.3 to 4.8), `include/`, `src/`, `natvis/` and `LICENSE.md`. SCons
(`SConstruct`, `tools/`), `test/`, `misc/` and upstream's README are left out. The build generates the bindings with Python
3.4 or later. No local patches.
