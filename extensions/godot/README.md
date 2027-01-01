# @crossbind/extension-godot

A Godot project's app, with its C++ as a GDExtension: Godot's editor exports it with the project's export preset, and
crossbind hands it to its installers and stores.

## Install

```sh
npm install crossbind @crossbind/extension-godot @crossbind/extension-dmg
```

```json
// package.json
"scripts": { "postinstall": "crossbind godot ignore" }
```

After each install it puts a `.gdignore` in `node_modules`, so that Godot's editor, opened before the first build, does
not import the packages' files or load a GDExtension it finds there. A build writes it too.

## Use

```js
// crossbind.config.js
import godot from '@crossbind/extension-godot';
import dmg from '@crossbind/extension-dmg';

export default { platforms: ['macos'], output: 'godot', extensions: [godot(), dmg()] };
```

```sh
npx crossbind build
```

The build exports with Godot's editor of this machine, of the project's Godot version and with its export templates:
the one `crossbind config set GODOT /path/to/Godot.app` names, else `godot` on the PATH, else `/Applications/Godot.app`. It exports
with the platform's only export preset; `godot({ presets: { macos: 'Name' } })` names one where there are more. Where
nothing changed, nothing is exported again.

`npx crossbind godot open -p android` installs the last build on the connected phone or headset, opens it and shows its
log until the game ends. On a Quest the log also has the frame rate: as the game starts, and for each second with late
frames. Ctrl+C ends the game too.

`npx crossbind godot dev -p android` installs a debug build and hands it the project's edits as it runs. An edited script,
material, shader or texture shows while the game goes on. An edited scene starts the current scene over. For edited C++ or
project settings the game opens anew, without another install. It needs Godot 4.4 or later.

`npx crossbind godot preview` writes a game without C++ as a preview to [share in crossbind Lab on a
headset](https://crossbind.dev/guide/virtual-reality/#share-godot), with no APK to install.
[crossbind godot](https://crossbind.dev/reference/cli/godot/) lists every command.

Before it exports, the build writes the project's `addons/crossbind`: crossbind's plugin and, for a game with C++, its
libraries in `bin/`, which a `.gitignore` there keeps out of git. What crossbind sets over the preset, a build number and
what a store asks of the app, the plugin gives Godot: commit its files and enable crossbind in Godot's Project > Project
Settings > Plugins. Godot's editor turns off an enabled plugin that a clone lacks.

On Android the export makes what the preset names, an APK or an app bundle, and the bundle for a store that takes one, as
[Google Play](https://crossbind.dev/guide/google-play/) does. A bundle needs the Android build template and Use Gradle
Build in the preset, or the stock template and `godot({ androidBundle: true })`. A release is signed with the key that
Godot's preset or environment names, else with crossbind's [upload key](https://crossbind.dev/guide/google-play/#upload-key).

## C++

The project's C++ in `src/native`, or the folders `nativeDir` names, becomes a GDExtension, with godot-cpp of this package
and the crossbind packages the project depends on. crossbind's entry calls the project's two functions at each level from
`SCENE` up:

```cpp
#include <crossbind/godot.hpp>

extern "C" void crossbind_initialize(godot::ModuleInitializationLevel level) {
    if (level == godot::MODULE_INITIALIZATION_LEVEL_SCENE) GDREGISTER_CLASS(Greeter);
}

extern "C" void crossbind_uninitialize(godot::ModuleInitializationLevel level) {}
```

`godot({ buildProfile: 'profile.json' })` compiles only the engine classes the project's C++ uses, with those they need,
instead of all of them. The path is from the project's folder, and the file names the classes:

```json
{ "enabled_classes": ["Image", "Node3D"] }
```

A Mac build compiles with this machine's CMake and Xcode, and godot-cpp generates its bindings with Python 3.4 or later. The
project's Godot is 4.3 or later. While Godot's editor is open, a debug build reloads the library in it.

## Platforms

See [Godot export options](https://crossbind.dev/reference/config/crossbind-config/#godot).
