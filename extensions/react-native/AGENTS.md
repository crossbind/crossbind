# AGENTS.md — @crossbind/extension-react-native

> React Native (CLI **and** Expo) integration. The most multi-platform extension in the repo: it touches Gradle (Android), CocoaPods + Xcode (iOS), Metro (JS), and SWIG (C++ bridge generation).

## Build entry points

- `index.js` supplies the `react-native-module` and `react-native` outputs, the Expo config wrapper and the Android signing extension.
- `script/module.js` resolves the CLI from the installed package manifest. Native projects invoke `crossbind build -o react-native-module` for a specific platform, architecture and configuration. Calling the full app build from one of its native tasks would recurse.
- `src/modules.js` supplies the binding, runs the Metro bundle in `script/build_js.js` when its inputs change and records the output location under `.crossbind/react-native-module`. The public module files live under the configured output folder.
- `src/product.js` runs the app's own Xcode or Gradle project for distribution. `src/expo.cjs` handles the projects Expo generates.

## Build flow on Android

1. Gradle's `crossbindDeps` task checks the NDK, prepares Release modules for the requested ABIs and updates the CMake dependency stamp only when its inputs change.
2. `crossbindAssets` copies the first ABI's runtime data into the library's generated assets directory.
3. `script/CMakeLists.txt` runs `build_android.js` with the actual ABI and build type. It reads the argument file one line at a time, includes the supplied CMake project and adds the JSI and React Native dependencies.

## Build flow on iOS

The pod's script phase calls `build_ios.js` for the selected SDK. The linker reads `ios/.crossbind/ios/<sdk>.link`. A changed list must invalidate an archive read by the previous link, even when the bridge path changed. Check both adding and removing a header and an unchanged build.

`build_ios.js` also copies the SDK's data to `ios/.crossbind/ios/<sdk>.data`. A pod's script cannot reach the app, so `react-native.config.js` gives the app's own target the `crossbind data` phase, which autolinking adds at `pod install`. That phase copies the folder into the app as `crossbind/`, where `CrossbindModule.mm` points `_CROSSBIND_DATA_PATH_`. Check a data-only edit and a removal in the built app.

## Build flow on JS side

crossbind's metro extension, which `crossbind(config)` in `metro.config.js` gives, hooks Metro's resolver/transformer to:

- Treat `.h` files as importable JS bridge modules.
- Watch native source dirs and trigger Metro reloads when bridge code regenerates.
- On Expo's web platform, build the wasm and serve it from the dev server; in an app with `react-native-web`, `crossbind(config)` stages the web dependencies before Metro starts, and Expo's serializer takes the glue into an export.

## Invariants

- Build arm64 for both the device and the simulator.
- **Podspec's `EXCLUDED_ARCHS[sdk=iphonesimulator*] = x86_64`** is mandatory. Apple Silicon Macs running the iOS simulator fail to link otherwise.
- **`script/CMakeLists.txt`** is invoked by **Gradle**, not by `crossbind build` directly. Its responsibilities differ from the crossbind asset CMakeLists; don't conflate them.
- Use the CLI and the module output. Native scripts must work with the published exports of crossbind.

## Common pitfalls

- **Editing `script/CMakeLists.txt` to do work it shouldn't.** It's a glue layer; real work belongs in the Node scripts it calls.
- **Forgetting to `pod install` after touching the podspec or sibling iOS helper.** iOS won't see the change.
- **Adding an arm64e or x86_64 simulator branch.** We dropped support deliberately. Any new CI matrix entry that includes them will fail.
- Read the module location from the output record so custom output directories work.
- Metro imports belong to the binding. A warm transform cache must not skip bridge generation.

## Validation

Strict gate (RN plugin → both mobile examples and their E2E fixtures):

```bash
pnpm run ci:linux:build && pnpm run e2e:dev && pnpm run e2e:prod
```

Mobile-specific (require macOS for iOS, Android SDK for Android):

```bash
# Android (Linux/macOS)
pnpm --filter=@crossbind/example-mobile-reactnative-cli android
pnpm run e2e:android

# iOS (macOS only)
cd examples/mobile-reactnative-cli/ios && pod install && cd -
pnpm --filter=@crossbind/example-mobile-reactnative-cli ios
pnpm run e2e:ios
```

CI workflows: `.github/workflows/test-{android,ios}-sample.yml`.

## Reference

- Sibling iOS pod: `extensions/react-native-ios/`
- Metro integration: `extensions/metro/`
- Setup: [React Native](https://crossbind.dev/guide/react-native/) and [Metro](https://crossbind.dev/guide/metro/)
- Canonical examples and fixture: `examples/mobile-reactnative-cli`, `examples/mobile-reactnative-expo`, `e2e/mobile-reactnative-cli`
- iOS CI workflow: `.github/workflows/test-ios-sample.yml`
