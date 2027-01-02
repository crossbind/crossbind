# @crossbind/docker

## Image family 1.0.30

### Patch Changes

- Updated sccache from 0.19.0 to 0.23.0 in `base` and every image built on it. It caches Emscripten's
  compiles, so a Web build with `CROSSBIND_SCCACHE` set can go through it too. The release also fixes
  ten security advisories, most of them in `sccache-dist`, which the images do not have.
- Emscripten's WasmFS in `web` asks the host, or OPFS, whether a file it knows is still there. A file that
  something outside the module had deleted stayed in its list: on OPFS and in Node.js a program could not write
  an output of that name again. In Node.js the patch also keeps a failed open from being taken for an open
  file, after which a write went to another file of the process, makes a renamed file readable and `rmdir`
  work on macOS, and implements `fsync`.

## Image family 1.0.29

### Minor Changes

- `rust-android` builds for 32-bit ARM too, `armv7-linux-androideabi`: many a TV runs 32-bit code alone.

### Patch Changes

- Updated musl to 1.2.5-r25 in the musl sysroots of `linux`: the rest of the fix for CVE-2026-107891,
  integer overflows in `regcomp`, and OVE-20261229-0001, memory that forged netlink messages could
  overwrite in `if_nameindex` and `getifaddrs`. Each new package was verified against the signed
  APKINDEX, as before.

## Image family 1.0.28

### Minor Changes

- `linux` has `mksquashfs`, from Debian's squashfs-tools, which packs a Linux app's snap.
- Updated the Rust tool images and WebAssembly sysroots from 1.100.1 to 1.101.0.

### Patch Changes

- SWIG `3cd2c178` of the fork keeps template arguments whole. A constructor that takes a
  `std::function`, a `std::shared_ptr<const T>` or a container of those by value, and a `…Listener`
  class with such arguments, got a binding that did not compile.

## Image family 1.0.27

### Minor Changes

- Updated the Rust tool images and WebAssembly sysroots from 1.99.1 to 1.100.1. The multithreaded
  sysroot build now handles Cargo's new directory layout. Windows builds link the synchronization
  library required by Rust's standard library on both x64 and arm64.
- Updated Gradle in `android-app` from 9.8.1 to 9.9.4. Its distribution ships Guava 33.7.2,
  which fixes CVE-2026-102554. The Android and Kotlin Gradle plugins still carry affected copies.

### Patch Changes

- Updated Node.js from 26.14.0 to 26.15.1 in `base` and all five images built on it. This fixes
  [CVE-2026-143945](https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability),
  a critical memory corruption vulnerability in `JSON.parse()`.
- Refreshed the `debian:trixie-slim` digest in `base` and the stage that builds the `linux` sysroots.
  Rebuilding `base` addresses the 49 HIGH findings per platform in the
  [20 December scan of 1.0.26](https://github.com/crossbind/crossbind/actions/runs/50606563914).
  Debian fixed CVE-2026-136270 in glibc `2.41-12+deb13u6` and CVE-2026-150246 in shadow
  `1:4.17.5-0+deb13u1`. The other 43 findings concern `linux-libc-dev`, updated to `6.12.122-1`.
  This package supplies kernel headers. The host provides the running kernel.
- Fixed the permissions on the `linux` image's musl license directory so builds running as the
  host user can copy the notices into Linux musl packages.

## Image family 1.0.26

### Minor Changes

- **npm and npx are gone from the images.** `base` copies only the `node` binary out of the Node
  image, so no image built on it carries npm, npx or `/usr/local/lib/node_modules`; crossbind runs
  neither in its containers. The npm 11.19.1 they carried vendors tar 7.5.22, whose 22 HIGH CVEs,
  fixed only in tar 8, the daily scan has found in every published 1.0.25 image since 3 December;
  npm 11.21.3 and 12.2.3, the newest, still take tar 7. The copies of brace-expansion and undici
  that `base` swapped into npm go with it. `web` now prunes Emscripten's development dependencies
  in the stage that copies emsdk, with emsdk's own npm; its `/emsdk/upstream` is the same as
  before, file for file.

### Patch Changes

- Moved Node.js to 26.14.0 (from 26.13.1).
- Rebuilding brings the Debian packages up to date. OpenSSL 3.5.10-1~deb13u1 (`libssl3t64`,
  `openssl`, `openssl-provider-legacy`) fixes CVE-2026-107494 and CVE-2026-124709 (HIGH), which the
  daily scan has found in every published 1.0.25 image since 5 December, and linux-libc-dev
  6.12.121-1 fixes 161 CVEs, 2 of them CRITICAL, found since 8 December. That package holds only
  the kernel's headers, not the kernel code these CVEs are in.

## Image family 1.0.25

### Minor Changes

- **Rust moved out of the platform images into tool images of its own.** `base`, `web`, `android`,
  `android-app`, `linux` and `windows` carry no Rust: no rustup, cargo or rustc, no Rust targets,
  and in `web` no wasm sysroots, 718 MB of `web` among them. Five new images carry it. `rust` holds
  the Rust 1.99.1 toolchain with its host's std alone. Built on it, `rust-web` adds the ST/MT wasm
  sysroots, the `rust-sysroot` image's own bytes, and `rust-android`, `rust-linux` and
  `rust-windows` add the std of the targets their platform image builds for. All four share the
  toolchain layer of `rust`, so a machine downloads and keeps it once. A crossbind build mounts the
  one of its platform image read-only into each cargo step's container
  (`docker run --mount type=image`, Docker Engine 28 or later) once the CLI pins this family; until
  then the CLI pins 1.0.24, whose images carry Rust themselves. Rust builds make the same archives as on 1.0.24 for
  android, linux, linuxmusl and win32. On wasm only the sysroot's path in the archives' name table
  changes, as the sysroots now sit in the tool image.
- Rust's notice and license texts travel in its tool images, under `/toolchain/share/doc/rust/`,
  beside the version of the rustc that keeps them; `/opt/licenses/rust` is gone from the platform
  images.
- The `web` image no longer probes the wasm sysroots: `rust-web`'s build does, with the same
  stable rustc, flags and panic strategy a build uses.

## Image family 1.0.24

### Patch Changes

- Moved swig to crossbind/swig `d1ad8a01`. A constructor that `%extend` adds to a class in a
  hand-written interface now binds. Such a constructor is a function that returns the new object:
  its registration named a constructor of the class itself, which the class does not have, so the
  call threw "this class cannot be constructed from these arguments", and with a reference or a C
  string argument, or without the shared_ptr features, the bridge did not compile. One with the
  argument count of a constructor the class has itself is still left out, with a line in the
  build. The bridges of interfaces without such a constructor are byte-identical to those of
  `63612ba3`.
- Rebuilding brings the Debian packages up to date: krb5 1.21.3-5+deb13u2 and linux-libc-dev
  6.12.118-1 in `base` and every image built on it, and OpenJDK 21.0.13.1 in `windows` and
  `android-app`. They fix what the daily scan finds in the published 1.0.23 images: 6 CVEs in
  OpenJDK (4 HIGH, 2 CRITICAL) since 20 November, and 14 in krb5 and 19 in the kernel's headers
  (HIGH) since 23 November.
- Refreshed the pinned `debian:trixie-slim` digest, the starting point of `base` (and so of
  every image built on it) and of the stage that assembles the `linux` sysroots. The tag is the
  same; upstream rebuilt it.
- Refreshed the pinned `node:26.13.1-trixie-slim` digest, upstream's rebuild of the same release
  on the refreshed Debian above. `base` copies only Node out of it.

## Image family 1.0.23

### Patch Changes

- Moved swig to crossbind/swig `63612ba3`. A function, method or constructor that takes a
  `std::unique_ptr` (by value, as an rvalue or through a const reference, through a typedef such as
  GEOS's `Geometry::Ptr` too) is left out of the bridge, with a line in the build: embind built the
  argument around the object a JavaScript handle still held, so the call destroyed that object and
  the handle destroyed it again. A `%template` instance in a hand-written interface now binds: the
  bridge spelled it as SWIG does (`Box<(int)>`) and did not compile. The bridges of interfaces
  without either are byte-identical to those of `8a568e37`.
- The `linux` image fetches its WebKitGTK packages in a stage of their own while Hermes builds,
  rather than before it, so a slow Launchpad no longer holds up the Hermes build. The image's files
  are unchanged.

## Image family 1.0.22

### Patch Changes

- Moved swig to crossbind/swig `8a568e37`. A method that `%extend` adds to a class in a hand-written
  interface now binds. Such a method is a function that takes the object as a raw pointer: its
  registration lacked `allow_raw_pointers()` unless another argument was a pointer, so the bridge
  did not compile ("Implicitly binding raw pointers is illegal"), and one that goes through an
  adapter was called as a member the class does not have. The bridges of interfaces without
  `%extend` are byte-identical to those of `a93ac710`.

## Image family 1.0.21

### Patch Changes

- Added sccache 0.19.0 to `base` and every image built on it, at `/usr/local/bin/sccache`: mozilla's static musl
  release, checked against its pinned SHA-256 for each architecture. A build whose environment sets
  `CROSSBIND_SCCACHE` compiles its C and C++ through it; nothing else runs it.
- Updated Node.js to 26.13.1, from 26.13.0, in `base` and every image built on it.
- Rebuilding brings the Debian packages up to date: linux-libc-dev 6.12.117-1 fixes CVE-2026-98466,
  CVE-2026-98715, CVE-2026-98853, CVE-2026-99109, CVE-2026-99281 and CVE-2026-99288 (HIGH), which
  the daily scan has found in every published 1.0.20 image built on `base` since 14 November. The
  package holds only the kernel's headers, not the kernel code these CVEs are in.

## Image family 1.0.20

### Patch Changes

- Updated Node.js to 26.13.0, from 24.22.1, in `base` and every image built on it. Node 26.13.0
  bundles npm 11.20.0; the image still installs npm 11.19.1 in its place, with the patched
  brace-expansion and undici, so npm is unchanged. The pinned `node:26.13.0-trixie-slim` digest
  is upstream's rebuild of the same release on the refreshed Debian below; `base` copies only Node
  out of it.
- Moved swig to crossbind/swig `a93ac710`. Its embind module's source now says that what the
  module writes into a bridge, in this and every earlier version, may be used under the SWIG
  library's terms, without restriction, so the GPL that covers SWIG itself does not reach the
  bridges. The runtime blocks the module writes now come from that library (`Lib/embind/`); the
  bridges are byte-identical to those of `9aa62a1e`.
- Refreshed the pinned `debian:trixie-slim` digest, the starting point of `base` (and so of
  every image built on it) and of the stage that assembles the `linux` sysroots. The tag is the
  same; upstream rebuilt it.

## Image family 1.0.19

### Patch Changes

- Compiled Kotlin in `android-app`'s warm-up project, so the image's offline Gradle cache holds the
  Kotlin compiler and library that the Android Gradle plugin builds Kotlin sources with, and an
  app's Android sources, an extension's among them, may be Kotlin. Without them a Kotlin source
  failed to compile offline, for want of `kotlin-build-tools-impl` 2.2.10. The cache grows by
  58 MB.
- Removed the jar of Closure Compiler's Java build from `web`. emcc runs Closure's native build,
  which the image has for both architectures, and only a JVM, which the image has not got, would
  run the jar, whose Guava 33.4.6 carried CVE-2026-102554.
- Rebuilt `windows` and `android-app` on OpenJDK 21.0.13 from Debian's security updates, which
  fixes CVE-2026-91403 and CVE-2026-91415.
- `android-app` still holds Guava with CVE-2026-102554 in Gradle 9.8.1, the Android Gradle
  plugin's dependencies and the Kotlin Gradle plugin, none of which has a release with Guava
  33.7.2. The image scans pass it under an exception in `.trivyignore` until 15 December 2026,
  which `docs/known-issues.md` tracks.
- Refreshed the pinned `debian:trixie-slim` digest, the starting point of `base` (and so of
  every image built on it) and of the stage that assembles the `linux` sysroots. The tag is the
  same; upstream rebuilt it.

## Image family 1.0.18

### Patch Changes

- Updated Emscripten to 6.0.13 in `web`. The Crossbind embind overload patch is rebased directly
  onto it (crossbind/emscripten@44d615ce) and is content-hash verified during the image build.
  Emscripten 6.0.13's WasmFS no longer has `FS.analyzePath` or `FS.findObject` and now supports
  `pipe2`, so libcurl's `curl_multi_init` returns a handle instead of NULL.

## Image family 1.0.17

### Patch Changes

- Updated undici, which npm vendors, to 6.29.1 in `base` and every image built on it. undici
  6.23.0 to 6.29.0 have CVE-2026-109869 (GHSA-xjj6-f33q-929c, HIGH), a denial of service through
  an unhandled error on excessive content-encodings, and the latest npm releases, 11.21.1 and
  12.2.1, still ship 6.29.0.
- Rebuilding brings the Debian packages up to date: libbrotli1 1.1.0-2+deb13u1 fixes
  CVE-2026-111497 (HIGH), an out-of-bounds write in the Brotli decoder. The daily scan has found
  both CVEs in every published 1.0.16 image built on `base` since 24 October.
- Updated musl to 1.2.5-r24 in the musl sysroots of `linux`, Alpine 3.23's fix for CVE-2026-107891,
  an integer overflow in `regcomp`. Alpine's mirrors no longer serve 1.2.5-r23. Each new package
  was verified against the signed APKINDEX, as before.

## Image family 1.0.16

### Patch Changes

- The `windows` image carries NSIS 3.11, Debian's `nsis` package, which builds a Windows app's
  installer, and jsign 7.6 on Debian's OpenJDK 21, which signs the app and its installer with
  Authenticode by a PKCS#12 file, a PKCS#11 token or a cloud's key service. The jsign jar is
  checked against its SHA-256.
- Updated Node.js to 24.22.1, a security release that fixes seven CVEs, in `base` and every image
  built on it.
- Updated certifi to 2026.10.19 in the Conan venv of `base`. Earlier releases trust the
  `emSign ECC Root CA - G3` root, under which eight revoked intermediate CAs have compromised keys
  (GHSA-6q48-6c7w-9gw2, CRITICAL); the daily scan has found it in every published 1.0.15 image
  built on `base` since 21 October.
- Refreshed the pinned `debian:trixie-slim` digest, the starting point of `base` (and so of
  every image built on it) and of the stage that assembles the `linux` sysroots. The tag is the
  same; upstream rebuilt it.

## Image family 1.0.15

### Patch Changes

- The `windows` image carries what a Windows app's host compiles and links against, for x64 and
  arm64: Hermes 250829098.0.17, built from its pinned source with llvm-mingw, and the headers of
  the WebView2 SDK 1.0.4258.31 (BSD-3-Clause), checked against the SHA-256 of their NuGet package.
  The app loads the WebView2 runtime the system carries, so no loader ships. zip archives the app.

## Image family 1.0.14

### Patch Changes

- Added the `android-app` image, built on `android`, which packages a crossbind app for Android with
  no network: Debian's OpenJDK 21, the Android SDK platform 36 and build tools 36.0.0 unpacked from
  their checked archives, Gradle 9.8.1, and a read-only Gradle cache (`GRADLE_RO_DEP_CACHE`) of
  every Maven artifact of the project crossbind writes, from the Android Gradle plugin 9.4.1 to the
  Hermes and androidx.webkit AARs, each checked by Gradle against the SHA-256 recorded in
  `android-app/gradle/verification-metadata.xml`. The plugin's bouncycastle, jose4j and jdom2 come at
  their fixed releases. Hermes 250829098.0.17's headers, stripped libraries and hermesc for the app's host sit in
  `/opt/crossbind/hermes`. amd64 only, as `android`.
- The `linux` image carries what a Linux app's host compiles and links against, for x64 and arm64:
  WebKitGTK 2.50.4 and the libraries its headers name, from sha256-checked Ubuntu 22.04 packages
  (`webkitgtk-sysroot.txt`), and Hermes 250829098.0.17, built from its pinned source with the
  image's own toolchains.
- An image's publish job downloads only its own digests, so a re-run of `android`'s cannot take in
  `android-app`'s.

## Image family 1.0.13

### Patch Changes

- Updated Node.js to 24.22.0 in `base` and every image built on it. Its bundled npm is 11.19.1, the
  release the image already installed in place of the bundled one, so npm and its patched
  brace-expansion and undici are unchanged.
- Updated Rust to 1.99.1 in the `base` and `rust-sysroot` images. The bootstrap image stays
  `rust:1.98.1-slim` at the same digest; its rustup installs exactly 1.99.1.
- Rebuilding brings the Debian packages up to date: curl 8.14.1-2+deb13u7 fixes CVE-2026-8286,
  CVE-2026-8927 and CVE-2026-92392 (HIGH), which the daily scan has found in every published 1.0.12
  image built on `base` since 14 October.

## Image family 1.0.12

### Patch Changes

- The `linux` and `windows` images carry Rust's stock std for every Node.js addon target they
  build, so Rust packages and app-local Rust link into Linux and Windows addons as they do into
  macOS ones: `x86_64` and `aarch64` of `unknown-linux-gnu` and `unknown-linux-musl` in `linux`, and
  of `pc-windows-gnullvm`, the targets built for llvm-mingw, in `windows`. rustup adds them to the
  pinned toolchain, as it adds the Android targets to `android`.
- Refreshed the pinned `debian:trixie-slim` digest, the starting point of `base` (and so of
  every image built on it) and of the stage that assembles the `linux` sysroots. The tag is the
  same; upstream rebuilt it.

## Image family 1.0.11

### Patch Changes

- Added Conan 2.33.0 to the `base` image, so every image of the family can build C and C++
  packages from ConanCenter with its own toolchain. Conan runs on Debian's Python 3.13 from a venv
  in `/opt/conan`, installed with `--require-hashes --only-binary :all:` from the wheels that
  `conan-requirements.txt` pins, and pip is removed afterwards. `CONAN_HOME` is
  `/var/cache/crossbind/conan`, writable by any uid like `CARGO_HOME`; the texts of the 16 Python
  packages are in `/opt/licenses/conan/`.

## Image family 1.0.10

### Patch Changes

- Updated Rust to 1.99.0 in the `base` and `rust-sysroot` images. The bootstrap image stays
  `rust:1.98.1-slim` at a refreshed digest; its rustup installs exactly 1.99.0, and only that
  toolchain survives in the images.

## Image family 1.0.9

### Patch Changes

- The `linux` image also builds native Node.js addons for musl. Next to the glibc 2.28 sysroots it
  carries musl 1.2.5 sysroots for x86_64 and aarch64, made of the Alpine 3.23 packages listed with
  their SHA-256 in `linuxmusl-sysroot.txt` (each verified against the signed APKINDEX when it was
  recorded), and a libc++ 19.1.7 built against each. A musl addon needs only musl's libc and
  `libgcc_s`, so it loads on Alpine 3.21 and newer. libc++abi keeps its own
  `__cxa_thread_atexit`, which musl does not provide.
- npm 11.19.1 vendors brace-expansion 5.0.9 and undici 6.28.0, whose HIGH CVEs (CVE-2026-102276,
  CVE-2026-102278, CVE-2026-19534) are fixed upstream but in no npm release yet. The base image
  replaces those two copies with brace-expansion 5.0.12 and undici 6.28.1 from hash-verified
  tarballs. Rebuilding also brings the Debian packages up to date, which the scan of the published
  1.0.8 images has been flagging since 30 September.

## Image family 1.0.8

### Patch Changes

- Added the `linux` and `windows` images, which build native Node.js addons for x64 and arm64 from
  either host architecture. `linux` compiles with clang 19 against glibc 2.28 sysroots made of
  sha256-checked Debian 10 packages and links libc++ 19.1.7, built against those sysroots, into
  every addon, so an addon loads on any distribution with glibc 2.28 or newer. `windows` carries
  llvm-mingw 20260922, whose addons import only the Universal C Runtime and system DLLs every
  Windows 10 installation has. Both install a `/usr/local/bin/install` that copies and then sets
  the mode, because coreutils' `install` now and then fails on Docker Desktop's macOS file sharing.

## Image family 1.0.7

### Patch Changes

- Moved swig to crossbind/swig `9aa62a1e`. Struct fields bind by their C++ type, the constants an app
  imports from a header bind as module constants, `readBuffer` and `writeBuffer` copy bytes to a
  `Uint8Array` and from any `ArrayBuffer` or view, and each binding embind skips is written beside
  the bridge, where crossbind prints it.

## Image family 1.0.6

### Patch Changes

- Moved the Android image to NDK r30 LTS (`30.0.16248370`), which carries clang 21 in place of
  r27d's clang 18. The image, the Android sample workflow, both React Native Gradle projects and
  the React Native plugin module now name that same NDK; they previously named four different
  ones, so an app could link objects produced by two toolchains.

## Image family 1.0.5

### Patch Changes

- The Android image installs the NDK from its own published archive, checked against the
  Google-published SHA-1 and a SHA-256 derived from those same bytes. It no longer carries a JDK,
  the Android command-line tools or `sdkmanager`. Command-line tools 16111833 turned `sdkmanager`
  into a shim that downloads a separately versioned "Android CLI" at build time and delegates the
  unpacking to it, which both breaks the pinned-bytes contract and left the NDK mode `0744`, so
  nothing was executable for the non-root user the image runs as.
- The Android NDK is also reachable at `ndk/current`. A caller that names the versioned path has
  to move in the same commit as the image, which it cannot, because the image is only published
  from main; one that names the stable path survives an NDK bump untouched.
- Refreshed the pinned `debian:trixie-slim` digest and taught the planner to keep tracking it.
  Dependabot was configured for it but never opened anything, because the reference carries a tag
  and a digest together and the tag never moves, so there is no version update to find.
- Refreshed the pinned `node:24.21.0-trixie-slim` and `rust:1.98.1-slim` base digests. Both tags
  name the same versions as before; upstream rebuilt them, and a digest pin cannot pick that up on
  its own, so the images carried whatever the distribution shipped when the digest was taken.

## Image family 1.0.4

### Patch Changes

- Updated the Crossbind SWIG fork to `844524ad2562f8f5a5f7ae2c7d4e230dded0b866`
  (Enhance embind C++ binding support), with a verified source archive SHA-256. The `base`,
  `web` and `android` images inherit the updated binding generator.
- Updated Node to 24.21.0 and moved the Rust bootstrap onto the now-published `rust:1.98.1-slim`
  image. The pinned toolchain is unchanged at Rust 1.98.1.
- The Rust stages now drop whatever toolchain the bootstrap image shipped by comparing it against
  the pin, instead of naming that version by hand in each Dockerfile, and assert that exactly one
  toolchain survives. The `base` image copies its Rust license texts through a `toolchains/*` glob,
  so a surviving second toolchain would have made that copy ambiguous.
- The `os` stage now applies the available Debian package upgrades before it installs the build
  tools. A digest-pinned base keeps the package versions it shipped with, so an already-patched
  package — such as the `gzip` fix for `CVE-2026-41992` — could not reach the images until Debian
  rebuilt the base tag itself. `--with-new-pkgs` lets a security fix bring a new dependency along
  without removing anything.

## Image family 1.0.3

### Patch Changes

- Updated the build toolchain to Node 24.20.0, Rust 1.98.1, Emscripten 6.0.9 and the stable
  wasi-sdk 34 release. The Crossbind embind overload patch is rebased directly onto Emscripten
  6.0.9 and is content-hash verified during the image build.
- Updated the Android SDK command-line installer to build 15859902 and verify its Google-published
  checksum. The Android NDK remains on the current r27d LTS release.
- Updated final WebAssembly links to use `em++` and removed the deprecated `WASM_BIGINT` setting,
  matching Emscripten 6 defaults. Image gates now compile and run the Crossbind type-overload
  extension and compile real C++ and Rust Android artifacts for both supported target arches.
- Made GHCR the only canonical registry so image publication needs no stored third-party registry
  credential. The release now produces and validates SLSA provenance and SPDX SBOMs, scans every
  platform digest for fixable high/critical vulnerabilities, signs through OIDC and is protected by
  the `toolchain-release` environment. All release actions and Buildx/Trivy versions are pinned.
- Images now default to uid/gid `10001:10001`; one-shot Crossbind builds additionally drop every
  Linux capability and set `no-new-privileges`. The default dry run is genuinely registry-write-free
  and scans its locally built image leaves before a writing run is considered.
- Refreshed the Debian base digest, replaced the Node image's bundled npm with the patched 11.19.1
  from a hash-verified tarball, pruned Emscripten's development-only npm dependencies and removed
  the NDK Python's unused setuptools, so the release scan reports no fixable high or critical
  finding in any image.

## 2.0.0-beta.50

### Minor Changes

- **The image family is 1.0.2, on Rust 1.98.0.** Stable moved, and a host build links against the
  sysroot these images ship — so a sysroot built by an older compiler is one nobody on current
  stable can use. The pinned Rust version now lives in `rust-sysroot.Dockerfile` alone and the
  scripts read it from there rather than repeating it.

- **The release is signed and mirrored.** Every image is published to GHCR, copied to Docker Hub
  with its referrer graph, and signed once by digest — root indexes and the android `linux/amd64`
  leaf the CLI pins directly. GHCR does not implement the OCI 1.1 referrers API and Docker Hub
  does, so the mode is declared per registry rather than negotiated, and the copy converts between
  them. A release earns its stable tag only after both registries agree byte for byte, both carry
  the same referrers, both verify the signature, and a near-miss certificate identity is refused.

### Patch Changes

- The sysroots are no longer packaged as a separate release artifact. A host build reads the same
  image layer over HTTPS, so there is one object instead of two and the channels cannot drift.

## 1.0.0

### Major Changes

- 🚀 first stable release
