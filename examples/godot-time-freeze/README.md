# @crossbind/example-godot-time-freeze

Time Freeze Lab is a Quest 3 game made with Godot. A wall blows up, you stop time with a hand, push the debris out of the way of a vase, point the bullets somewhere else, and let time run again.

Everything that breaks is moved by a [C++ core](src/native/sim) on [Jolt Physics](https://github.com/jrouwe/JoltPhysics), which crossbind takes from ConanCenter and builds into a GDExtension. It steps on threads of its own, so the picture never waits for it, and it knows nothing of Godot.

## Play

| | Controllers | Bare hands | Desktop |
|---|---|---|---|
| Press the red button | push it down | push it down | space |
| Stop time, let it go | left grip or trigger, or A or X | close the left fist | Q |
| Push debris | point at it and move the right hand through it | the same | move the mouse |
| Take and turn a bullet | hold the right grip or trigger | pinch with the right hand | hold the left button, and shift to turn |

While time stands still, the grabbing arm reaches what it points at, however far. B or Y on the other controller swaps the hands. On a desktop the wheel sets the reach and the right button looks around.

## Build

It needs Docker, Godot 4.6.1 with its export templates, and the [Godot OpenXR Vendors](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/4.3.0-stable) 4.3.0 add-on in `addons/godotopenxrvendors`.

```sh
pnpm run build:editor   # the C++ for Godot's editor on this Mac
pnpm run build:android  # the APK, in dist
```

`build:android` signs with the key that Godot reads from `GODOT_ANDROID_KEYSTORE_RELEASE_PATH`, `GODOT_ANDROID_KEYSTORE_RELEASE_USER` and `GODOT_ANDROID_KEYSTORE_RELEASE_PASSWORD`.

## Check

```sh
node --test test/world.test.js                                          # the game's rules, on the C++ core
godot --headless --xr-mode off --fixed-fps 72 --path . -- --check       # loses and wins every level
```

On a headset the game gives up chips, then shadow and glass, then solid pieces when frames come late, and writes what it measured each second to `Android/data/dev.crossbind.timefreeze/files/frames.csv`.

## Art

`art/` holds the Blender scripts that make the room, the props, the broken pieces and the sounds. The textures are from [Poly Haven](https://polyhaven.com), under CC0.

[Virtual reality with crossbind](https://crossbind.dev/guide/virtual-reality/)
