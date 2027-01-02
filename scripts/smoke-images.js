#!/usr/bin/env node
// Smoke test for the crossbind image family, one run per image AND architecture - a toolchain can
// be missing on exactly one leaf of a multi-arch index and nothing else would notice.
//
//   node scripts/smoke-images.js                 # every image built locally
//   node scripts/smoke-images.js web:amd64       # just one
//   node scripts/smoke-images.js --published     # what the registry actually serves
//
// Asserts what the images promise: the pinned toolchain versions, a compile that actually runs,
// the caches a container running as the host uid must be able to write, and the things that must
// NOT be there - rust-src, RUSTC_BOOTSTRAP and the pip that installed Conan. Rust is a tool image of
// its own: each image's run mounts the one of its platform, as a build does, and checks Rust there.

import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

// The version lives in one place - the Dockerfile that builds the sysroot - because a copy here
// would agree with it right up until someone bumps one and not the other.
const RUST_VERSION = fs
    .readFileSync(new URL('../tooling/docker/rust-sysroot.Dockerfile', import.meta.url), 'utf8')
    .match(/^ARG RUST_VERSION=(.+)$/m)?.[1]
    ?.trim();
if (!RUST_VERSION) throw new Error('cannot read ARG RUST_VERSION from tooling/docker/rust-sysroot.Dockerfile');
const WEB_DOCKERFILE = fs.readFileSync(new URL('../tooling/docker/web.Dockerfile', import.meta.url), 'utf8');
const EMSDK_VERSION = WEB_DOCKERFILE.match(/^ARG EMSDK_VERSION=(.+)$/m)?.[1]?.trim();
const WASI_SDK_VERSION = WEB_DOCKERFILE.match(/^ARG WASI_SDK_VERSION=(.+)$/m)?.[1]?.trim();
if (!EMSDK_VERSION || !WASI_SDK_VERSION) throw new Error('cannot read web toolchain versions from tooling/docker/web.Dockerfile');
const NODE_VERSION = fs.readFileSync(new URL('../.nvmrc', import.meta.url), 'utf8').trim();
const CONAN_VERSION = fs.readFileSync(new URL('../tooling/docker/conan-requirements.txt', import.meta.url), 'utf8').match(/^conan==(\S+)/m)?.[1];
if (!CONAN_VERSION) throw new Error('cannot read the conan pin from tooling/docker/conan-requirements.txt');
const ANDROID_APP_DOCKERFILE = fs.readFileSync(new URL('../tooling/docker/android-app.Dockerfile', import.meta.url), 'utf8');
const GRADLE_VERSION = ANDROID_APP_DOCKERFILE.match(/^ARG GRADLE_VERSION=(.+)$/m)?.[1]?.trim();
const BUILD_TOOLS = ANDROID_APP_DOCKERFILE.match(/^ARG BUILD_TOOLS=(.+)$/m)?.[1]?.trim();
const ANDROID_HERMES_VERSION = ANDROID_APP_DOCKERFILE.match(/^ARG HERMES_VERSION=(.+)$/m)?.[1]?.trim();
if (!GRADLE_VERSION || !BUILD_TOOLS || !ANDROID_HERMES_VERSION)
    throw new Error('cannot read the app toolchain versions from tooling/docker/android-app.Dockerfile');
const LINUX_HERMES_VERSION = fs
    .readFileSync(new URL('../tooling/docker/linux.Dockerfile', import.meta.url), 'utf8')
    .match(/^ARG HERMES_VERSION=(.+)$/m)?.[1]
    ?.trim();
if (!LINUX_HERMES_VERSION) throw new Error('cannot read ARG HERMES_VERSION from tooling/docker/linux.Dockerfile');
const WINDOWS_HERMES_VERSION = fs
    .readFileSync(new URL('../tooling/docker/windows.Dockerfile', import.meta.url), 'utf8')
    .match(/^ARG HERMES_VERSION=(.+)$/m)?.[1]
    ?.trim();
if (!WINDOWS_HERMES_VERSION) throw new Error('cannot read ARG HERMES_VERSION from tooling/docker/windows.Dockerfile');
// The project android-app warmed its dependency cache with, mounted into the container, where it must build offline.
const PROBE = fileURLToPath(new URL('../tooling/docker/android-app', import.meta.url));

// Local builds carry one tag per architecture, because `docker build --load` cannot produce a
// multi-arch index; a published image is a single index that resolves per platform on pull.
const PUBLISHED = process.argv.includes('--published');
const VERSION = fs.readFileSync(new URL('../tooling/docker/VERSION', import.meta.url), 'utf8').trim();
const refFor = (name, local) => (PUBLISHED ? `ghcr.io/crossbind/${name}:${VERSION}` : local);

// Where a build mounts Rust's tool image (extensions/rust/src/rustTool.js).
const RUST_TOOL = '/opt/crossbind/tools/rust/rust';

const IMAGES = [
    { name: 'base', ref: refFor('base', 'crossbind/base:dev'), arch: 'arm64' },
    { name: 'base', ref: refFor('base', 'crossbind/base:dev-amd64'), arch: 'amd64' },
    { name: 'web', ref: refFor('web', 'crossbind/web:dev'), arch: 'arm64', rust: refFor('rust-web', 'crossbind/rust-web:dev') },
    { name: 'web', ref: refFor('web', 'crossbind/web:dev-amd64'), arch: 'amd64', rust: refFor('rust-web', 'crossbind/rust-web:dev-amd64') },
    { name: 'android', ref: refFor('android', 'crossbind/android:dev'), arch: 'amd64', rust: refFor('rust-android', 'crossbind/rust-android:dev') },
    {
        name: 'android-app',
        ref: refFor('android-app', 'crossbind/android-app:dev'),
        arch: 'amd64',
        rust: refFor('rust-android', 'crossbind/rust-android:dev'),
        offline: true,
        probe: PROBE,
    },
    { name: 'linux', ref: refFor('linux', 'crossbind/linux:dev'), arch: 'arm64', rust: refFor('rust-linux', 'crossbind/rust-linux:dev') },
    { name: 'linux', ref: refFor('linux', 'crossbind/linux:dev-amd64'), arch: 'amd64', rust: refFor('rust-linux', 'crossbind/rust-linux:dev-amd64') },
    { name: 'windows', ref: refFor('windows', 'crossbind/windows:dev'), arch: 'arm64', rust: refFor('rust-windows', 'crossbind/rust-windows:dev') },
    {
        name: 'windows',
        ref: refFor('windows', 'crossbind/windows:dev-amd64'),
        arch: 'amd64',
        rust: refFor('rust-windows', 'crossbind/rust-windows:dev-amd64'),
    },
];

// A container that cannot write these is a container that cannot build: crossbind runs docker with
// --user <host uid>, which has no passwd entry and therefore no home of its own.
const HOST_UID = '1000:1000';

// `set -e` ignores a command that fails anywhere but at the end of an && list, so every check in
// these scripts stands on its own line. Collapsing one back into `check && echo` silently disarms it.

const BASE_SCRIPT = `set -e
node -e 'process.exit(process.versions.node === "${NODE_VERSION}" ? 0 : 1)'
echo "node $(node -v)"
test ! -e /usr/local/lib/node_modules
test ! -e /usr/local/bin/npm
test ! -e /usr/local/bin/npx
echo "no npm or npx"
swig -version | sed -n 's/.*SWIG Version //p' | head -1 | sed 's/^/swig /'
cmake --version | head -1
test -f /opt/licenses/README.md
echo "licenses $(ls /opt/licenses | wc -l | tr -d ' ') entries + README"
test ! -e /usr/local/rustup
test ! -e /usr/local/cargo
test ! -e /opt/crossbind/rust
test ! -e /opt/licenses/rust
echo "no Rust of the image's own"
touch "$CARGO_HOME/.probe"
rm "$CARGO_HOME/.probe"
echo "cargo home writable"
conan --version | grep -qx 'Conan version ${CONAN_VERSION}'
echo "conan ${CONAN_VERSION}"
test ! -e /opt/conan/bin/pip
echo "pip absent from the conan venv"
test -n "$(ls /opt/licenses/conan)"
echo "conan licenses $(ls /opt/licenses/conan | wc -l | tr -d ' ') packages"
touch "$CONAN_HOME/.probe"
rm "$CONAN_HOME/.probe"
echo "conan home writable"
`;

// Rust's tool, which every image but base runs with, mounted where a build mounts it.
const RUST_SCRIPT = `set -e
export PATH=${RUST_TOOL}/toolchain/bin:$PATH
rustc -vV | sed -n 's/^release: //p' | grep -qx '${RUST_VERSION}'
echo "rustc $(rustc -vV | sed -n 's/^release: //p') cargo $(cargo --version | cut -d' ' -f2), from the tool image"
test ! -d ${RUST_TOOL}/toolchain/lib/rustlib/src
echo "rust-src absent"
test -f ${RUST_TOOL}/toolchain/share/doc/rust/COPYRIGHT-library.html
test "$(cat ${RUST_TOOL}/toolchain/share/doc/rust/rustc-version.txt)" = "$(rustc --version)"
echo "the std's notice and the rustc that keeps it"
`;

// What tooling/docker/emscripten-wasmfs.patch changes, on a host folder: each line here fails without it.
const WASMFS_PROBE = `#include <emscripten.h>
#include <emscripten/wasmfs.h>
#include <errno.h>
#include <fcntl.h>
#include <stdio.h>
#include <string.h>
#include <sys/stat.h>
#include <unistd.h>

#define CHECK(ok) if (!(ok)) { fprintf(stderr, "wasmfs probe: %s (errno %d)%c", #ok, errno, 10); return 1; }

backend_t wasmfs_create_root_dir() { return wasmfs_create_node_backend("/tmp/wasmfs/files"); }

static bool create(const char* path, const char* text) {
  int fd = open(path, O_CREAT | O_EXCL | O_WRONLY, 0644);
  return fd >= 0 && write(fd, text, strlen(text)) == (ssize_t)strlen(text) && fsync(fd) == 0 && close(fd) == 0;
}

static bool holds(const char* path, const char* text) {
  char found[16] = {};
  int fd = open(path, O_RDONLY);
  return fd >= 0 && read(fd, found, sizeof(found) - 1) >= 0 && close(fd) == 0 && strcmp(found, text) == 0;
}

int main() {
  struct stat info;
  CHECK(create("/output", "first"));
  EM_ASM({ require("node:fs").unlinkSync("files/output"); });
  CHECK(stat("/output", &info) == -1 && errno == ENOENT);
  CHECK(create("/output", "second"));
  CHECK(rename("/output", "/renamed") == 0 && holds("/renamed", "second"));

  // A failed open gave its error number as the host's file: EACCES is 2, so a write went to stderr.
  CHECK(create("/secret", ""));
  EM_ASM({ require("node:fs").chmodSync("files/secret", 0); });
  CHECK(open("/secret", O_RDONLY) == -1 && errno == EACCES);

  CHECK(mkdir("/folder", 0755) == 0 && create("/folder/file", "third"));
  EM_ASM({ require("node:fs").rmSync("files/folder", { recursive: true }); });
  CHECK(open("/folder/file", O_CREAT | O_WRONLY, 0644) == -1 && errno == ENOENT);
  return 0;
}
`;

const WEB_SCRIPT = `${BASE_SCRIPT}
emcc --version | head -1 | grep -F ' ${EMSDK_VERSION} '
echo "emscripten ${EMSDK_VERSION}"
test -x /opt/wasi-sdk/bin/clang
echo "wasi-sdk present"
head -1 /opt/wasi-sdk/VERSION | grep -E '^${WASI_SDK_VERSION}(\\.0)?([+ -]|$)'
echo "wasi-sdk $(head -1 /opt/wasi-sdk/VERSION)"
node -e 'const m=require("${RUST_TOOL}/sysroot/${RUST_VERSION}/manifest.json");
  if (m.rustc !== "${RUST_VERSION}") { console.error("sysroot rustc " + m.rustc); process.exit(1) }
  if (m.emsdk !== "${EMSDK_VERSION}") { console.error("sysroot emsdk " + m.emsdk); process.exit(1) }
  for (const v of ["st","mt"]) if (!m.variants[v]) { console.error("missing variant " + v); process.exit(1) }
  console.log("sysroot " + m.rustc + " emsdk=" + m.emsdk + " " + m.target + " panic=" + m.panic)'
test -f ${RUST_TOOL}/sysroot/${RUST_VERSION}/mt/lib/rustlib/wasm32-unknown-emscripten/lib/libstd-*.rlib
echo "mt std present"
for variant in st mt; do
  test -d "${RUST_TOOL}/sysroot/current/\${variant}/lib/rustlib/$(rustc -vV | sed -n 's/^host: //p')"
done
echo "both sysroots reach the toolchain's host std"
touch "$EM_CACHE/.probe"
rm "$EM_CACHE/.probe"
echo "em cache writable"
cd /tmp && printf '#include <stdio.h>\\nint main(){printf("ok\\\\n");return 0;}\\n' > s.c
emcc s.c -o s.js
node s.js | grep -qx ok
echo "emcc compile+run ok"
printf '#include <emscripten/bind.h>\\n#include <string>\\nint pick(int){return 1;} int pick(std::string){return 2;}\\nEMSCRIPTEN_BINDINGS(smoke){emscripten::function("pick", emscripten::select_overload<int(int)>(&pick)); emscripten::function("pick", emscripten::select_overload<int(std::string)>(&pick));}\\n' > overload.cpp
em++ overload.cpp -lembind -sMODULARIZE=1 -sEXPORT_ES6=1 -o overload.mjs
printf 'import createModule from "./overload.mjs"; const m=await createModule(); if(m.pick(7)!==1||m.pick("x")!==2) process.exit(1);\\n' > overload-check.mjs
node overload-check.mjs
echo "embind type overload compile+run ok"
for lib in "$EM_CACHE"/sysroot/lib/wasm32-emscripten/libwasmfs.a "$EM_CACHE"/sysroot/lib/wasm32-emscripten/libwasmfs-*.a; do
  /emsdk/upstream/bin/llvm-nm "\${lib}" 2> /dev/null | grep -q _wasmfs_node_is_same_file
done
mkdir /tmp/wasmfs
cd /tmp/wasmfs
cat > probe.cpp <<'EOF'
${WASMFS_PROBE}EOF
for flags in "-O0" "-O2" "-O2 -pthread"; do
  rm -rf files
  mkdir files
  em++ probe.cpp \${flags} -sWASMFS -o probe.js
  node probe.js
done
echo "wasmfs asks the host about its files"
export CONAN_HOME=/tmp/conan-home
conan profile detect > /dev/null 2>&1
printf '[settings]\\nos=Emscripten\\narch=wasm\\ncompiler=emcc\\ncompiler.version=${EMSDK_VERSION}\\ncompiler.libcxx=libc++\\nbuild_type=Release\\n[conf]\\ntools.cmake.cmaketoolchain:user_toolchain=["/emsdk/upstream/emscripten/cmake/Modules/Platform/Emscripten.cmake"]\\n' > /tmp/wasm.profile
mkdir /tmp/conan-probe
cd /tmp/conan-probe
conan new cmake_lib -d name=probe -d version=0.1 > /dev/null
conan create . -pr:h /tmp/wasm.profile -pr:b default --build=missing --no-remote > /tmp/conan-create.log 2>&1 || { tail -20 /tmp/conan-create.log >&2; exit 1; }
test -n "$(find "$CONAN_HOME/p" -name libprobe.a)"
echo "conan create with emcc ok"
`;

const ANDROID_SCRIPT = `${BASE_SCRIPT}
test -x "$NDK_ROOT/toolchains/llvm/prebuilt/linux-x86_64/bin/aarch64-linux-android31-clang"
echo "ndk arm64 clang present"
test -x "$NDK_ROOT/toolchains/llvm/prebuilt/linux-x86_64/bin/x86_64-linux-android31-clang"
echo "ndk x86_64 clang present"
test -x "$NDK_ROOT/toolchains/llvm/prebuilt/linux-x86_64/bin/armv7a-linux-androideabi31-clang"
echo "ndk armv7 clang present"
test -d ${RUST_TOOL}/toolchain/lib/rustlib/aarch64-linux-android
test -d ${RUST_TOOL}/toolchain/lib/rustlib/x86_64-linux-android
test -d ${RUST_TOOL}/toolchain/lib/rustlib/armv7-linux-androideabi
cd /tmp && printf 'extern "C" int crossbind_probe(){return 7;}\n' > android.cpp
for pair in aarch64-linux-android:aarch64-linux-android31 x86_64-linux-android:x86_64-linux-android31 armv7-linux-androideabi:armv7a-linux-androideabi31; do
  target="\${pair%%:*}"
  "$NDK_ROOT/toolchains/llvm/prebuilt/linux-x86_64/bin/\${pair#*:}-clang++" -c android.cpp -o "\${target}.o"
  printf 'pub extern "C" fn crossbind_rust_probe()->i32{7}\n' > android.rs
  rustc --target "\${target}" --crate-type staticlib -C panic=abort android.rs -o "lib\${target}.a"
  test -s "\${target}.o"
  test -s "lib\${target}.a"
done
echo "android C++ and Rust targets compile"
`;

// An app's Gradle project builds with no network, from what the image carries alone.
const ANDROID_APP_SCRIPT = `${ANDROID_SCRIPT}
touch "$GRADLE_USER_HOME/.probe"
rm "$GRADLE_USER_HOME/.probe"
touch "$ANDROID_USER_HOME/.probe"
rm "$ANDROID_USER_HOME/.probe"
echo "gradle and android homes writable"
javac -version
gradle --version | grep -qx 'Gradle ${GRADLE_VERSION}'
echo "gradle ${GRADLE_VERSION}"
"$ANDROID_HOME/build-tools/${BUILD_TOOLS}/aapt2" version
test -f /opt/licenses/ndk-NOTICE
test -f /opt/licenses/android-platform-NOTICE.txt
test -f /opt/licenses/android-build-tools-NOTICE.txt
test -f /opt/licenses/gradle-LICENSE
test -f /opt/licenses/hermes-LICENSE
hermes=/opt/crossbind/hermes/${ANDROID_HERMES_VERSION}/android
test -f "$hermes/include/hermes/hermes.h"
test "$(stat -c %s "$hermes/libs/android.arm64-v8a/libhermesvm.so")" -lt 10000000
test "$(stat -c %s "$hermes/libs/android.x86_64/libhermesvm.so")" -lt 10000000
test "$(stat -c %s "$hermes/libs/android.armeabi-v7a/libhermesvm.so")" -lt 10000000
"$hermes/bin/hermesc" -version > /dev/null
echo "hermes ${ANDROID_HERMES_VERSION} for the app's host, its libraries stripped"
cp -R /probe /tmp/probe
gradle --offline --no-daemon --no-watch-fs --console=plain -q -p /tmp/probe assembleDebug assembleRelease bundleRelease > /tmp/probe.log 2>&1 || { tail -20 /tmp/probe.log >&2; exit 1; }
test -s /tmp/probe/app/build/outputs/apk/debug/app-debug.apk
test -s /tmp/probe/app/build/outputs/apk/release/app-release-unsigned.apk
test -s /tmp/probe/app/build/outputs/bundle/release/app-release.aab
echo "gradle builds both APKs and the bundle with no network, from verified artifacts"
`;

// An addon the image builds must load on any glibc from 2.28 on, or any musl from 1.2.5 on, and bring
// its own C++ runtime. musl has no __cxa_thread_atexit_impl, so a musl addon must not need one.
const LINUX_SCRIPT = `${BASE_SCRIPT}
nasm -v
mkdir /tmp/snap
echo ok > /tmp/snap/file
mksquashfs /tmp/snap /tmp/app.snap -noappend -comp xz -no-fragments -no-progress -all-root -no-xattrs > /dev/null
unsquashfs -cat /tmp/app.snap file | grep -qx ok
echo "mksquashfs packs with xz"
test -f /opt/licenses/linux-sysroot/libcxx-LICENSE.TXT
test -f /opt/licenses/linux-sysroot/musl/musl-COPYRIGHT
test -r /opt/licenses/linux-sysroot/musl/musl-COPYRIGHT
cd /tmp && printf '#include <string>\nextern "C" int crossbind_probe(){return static_cast<int>(std::string("ok").size());}\n' > addon.cpp
printf '#include <string>\nextern "C" int crossbind_probe(){thread_local std::string value("ok");return static_cast<int>(value.size());}\n' > tls.cpp
for triple in x86_64-linux-gnu aarch64-linux-gnu; do
  test -f "/opt/crossbind/linux/\${triple}.cmake"
  "/opt/crossbind/linux/bin/\${triple}-clang++" -shared -fPIC addon.cpp -o "\${triple}.so"
  test -z "$(/usr/lib/llvm-19/bin/llvm-readelf --dynamic "\${triple}.so" | grep -e 'libstdc++' -e 'libc++')"
  newest=$(/usr/lib/llvm-19/bin/llvm-objdump -T "\${triple}.so" | grep -o 'GLIBC_[0-9.]*' | sort -uV | tail -1)
  test "$(printf '%s\\nGLIBC_2.28\\n' "\${newest}" | sort -V | tail -1)" = GLIBC_2.28
  echo "\${triple} addon: no shared C++ runtime, newest symbol \${newest}"
done
for triple in x86_64-alpine-linux-musl aarch64-alpine-linux-musl; do
  test -f "/opt/crossbind/linux/\${triple}.cmake"
  "/opt/crossbind/linux/bin/\${triple}-clang++" -shared -fPIC tls.cpp -o "\${triple}.so"
  needed=$(/usr/lib/llvm-19/bin/llvm-readelf --dynamic "\${triple}.so" | sed -n 's/.*Shared library: \\[\\(.*\\)\\]/\\1/p')
  test -z "$(echo "\${needed}" | grep -v -e '^libc\\.musl-' -e '^libgcc_s\\.so\\.1$')"
  test -z "$(/usr/lib/llvm-19/bin/llvm-nm -D --undefined-only "\${triple}.so" | grep ' U __cxa_thread_atexit_impl$')"
  echo "\${triple} addon: needs only musl and libgcc_s"
done
printf '#[no_mangle]\npub extern "C" fn crossbind_rust_probe() -> i32 { std::thread::spawn(|| 7).join().unwrap() }\n' > probe.rs
printf 'extern "C" int crossbind_rust_probe();\nextern "C" int crossbind_probe(){return crossbind_rust_probe();}\n' > rust.cpp
for pair in x86_64-unknown-linux-gnu:x86_64-linux-gnu aarch64-unknown-linux-gnu:aarch64-linux-gnu; do
  rust="\${pair%%:*}"
  triple="\${pair#*:}"
  test -d "${RUST_TOOL}/toolchain/lib/rustlib/\${rust}"
  rustc --target "\${rust}" --crate-type staticlib -O probe.rs -o "lib\${rust}.a"
  "/opt/crossbind/linux/bin/\${triple}-clang++" -shared -fPIC -Wl,-z,defs rust.cpp "lib\${rust}.a" -lgcc_s -lutil -lrt -lpthread -lm -ldl -o "\${rust}.so"
  newest=$(/usr/lib/llvm-19/bin/llvm-objdump -T "\${rust}.so" | grep -o 'GLIBC_[0-9.]*' | sort -uV | tail -1)
  test "$(printf '%s\\nGLIBC_2.28\\n' "\${newest}" | sort -V | tail -1)" = GLIBC_2.28
  echo "\${rust} std links into an addon, newest symbol \${newest}"
done
for pair in x86_64-unknown-linux-musl:x86_64-alpine-linux-musl aarch64-unknown-linux-musl:aarch64-alpine-linux-musl; do
  rust="\${pair%%:*}"
  triple="\${pair#*:}"
  test -d "${RUST_TOOL}/toolchain/lib/rustlib/\${rust}"
  rustc --target "\${rust}" --crate-type staticlib -O -C target-feature=-crt-static probe.rs -o "lib\${rust}.a"
  "/opt/crossbind/linux/bin/\${triple}-clang++" -shared -fPIC -Wl,-z,defs rust.cpp "lib\${rust}.a" -lgcc_s -o "\${rust}.so"
  needed=$(/usr/lib/llvm-19/bin/llvm-readelf --dynamic "\${rust}.so" | sed -n 's/.*Shared library: \\[\\(.*\\)\\]/\\1/p')
  test -z "$(echo "\${needed}" | grep -v -e '^libc\\.musl-' -e '^libgcc_s\\.so\\.1$')"
  echo "\${rust} std links into an addon that needs only musl and libgcc_s"
done
printf '#include <iostream>\nint main(){std::cout << "ok" << std::endl;return 0;}\n' > main.cpp
"/opt/crossbind/linux/bin/$(uname -m)-linux-gnu-clang++" main.cpp -o main
./main | grep -qx ok
echo "$(uname -m) program compile+run ok"
root="/opt/crossbind/sysroots/$(uname -m)-alpine-linux-musl"
"/opt/crossbind/linux/bin/$(uname -m)-alpine-linux-musl-clang++" main.cpp -o main-musl
"\${root}/lib/ld-musl-$(uname -m).so.1" --library-path "\${root}/usr/lib" ./main-musl | grep -qx ok
echo "$(uname -m) musl program compile+run ok"
install -m 0644 addon.cpp installed.cpp
test -f installed.cpp
echo "install shim ok"
test -f /opt/licenses/hermes-LICENSE
for pair in x64:x86_64-linux-gnu arm64:aarch64-linux-gnu; do
  triple="\${pair#*:}"
  gtk="/opt/crossbind/webkitgtk/\${triple}"
  test -f "\${gtk}/usr/include/webkitgtk-4.1/webkit2/webkit2.h"
  test -e "\${gtk}/usr/lib/\${triple}/libwebkit2gtk-4.1.so"
  test -n "$(ls "/opt/licenses/webkitgtk/\${triple}")"
  hermes="/opt/crossbind/hermes/${LINUX_HERMES_VERSION}/linux-\${pair%%:*}"
  test -f "\${hermes}/lib/libhermesvm_a.a"
  test -f "\${hermes}/include/jsi/jsi.h"
  "\${hermes}/bin/hermesc" -version > /dev/null
  echo "\${triple} app: WebKitGTK and Hermes ${LINUX_HERMES_VERSION}"
done
`;

// An addon the image builds may import only what every Windows 10 carries.
const WINDOWS_SCRIPT = `${BASE_SCRIPT}
nasm -v
test -f /opt/licenses/llvm-mingw/COPYING.MinGW-w64-runtime.txt
cd /tmp && printf '#include <string>\nextern "C" __declspec(dllexport) int crossbind_probe(){return static_cast<int>(std::string("ok").size());}\n' > addon.cpp
for triple in x86_64-w64-mingw32 aarch64-w64-mingw32; do
  test -f "/opt/crossbind/windows/\${triple}.cmake"
  test -x "/opt/llvm-mingw/bin/\${triple}-windres"
  "/opt/llvm-mingw/bin/\${triple}-clang++" -shared -static addon.cpp -o "\${triple}.dll"
  imports=$(/opt/llvm-mingw/bin/llvm-objdump -p "\${triple}.dll" | sed -n 's/^ *DLL Name: //p')
  test -n "\${imports}"
  test -z "$(echo "\${imports}" | grep -v -i -e '^api-ms-win-crt-' -e '^kernel32\\.dll$')"
  echo "\${triple} addon imports only the UCRT and KERNEL32"
done
printf '#[no_mangle]\npub extern "C" fn crossbind_rust_probe() -> i32 { std::thread::spawn(|| 7).join().unwrap() }\n' > probe.rs
printf 'extern "C" int crossbind_rust_probe();\nextern "C" __declspec(dllexport) int crossbind_probe(){return crossbind_rust_probe();}\n' > rust.cpp
for pair in x86_64-pc-windows-gnullvm:x86_64-w64-mingw32 aarch64-pc-windows-gnullvm:aarch64-w64-mingw32; do
  rust="\${pair%%:*}"
  triple="\${pair#*:}"
  test -d "${RUST_TOOL}/toolchain/lib/rustlib/\${rust}"
  rustc --target "\${rust}" --crate-type staticlib -O probe.rs -o "lib\${rust}.a"
  "/opt/llvm-mingw/bin/\${triple}-clang++" -shared -static rust.cpp "lib\${rust}.a" -lkernel32 -lntdll -luserenv -lws2_32 -ldbghelp -lsynchronization -lunwind -o "\${rust}.dll"
  imports=$(/opt/llvm-mingw/bin/llvm-objdump -p "\${rust}.dll" | sed -n 's/^ *DLL Name: //p')
  test -z "$(echo "\${imports}" | grep -v -i -e '^api-ms-win-' -e '^kernel32\\.dll$' -e '^ntdll\\.dll$' -e '^userenv\\.dll$' -e '^ws2_32\\.dll$' -e '^dbghelp\\.dll$' -e '^bcryptprimitives\\.dll$')"
  echo "\${rust} std links into an addon that imports only system DLLs"
done
install -m 0644 addon.cpp installed.cpp
test -f installed.cpp
echo "install shim ok"
zip -v > /dev/null
printf 'Unicode true\nRequestExecutionLevel user\nOutFile probe-setup.exe\n!include MUI2.nsh\n!insertmacro MUI_PAGE_INSTFILES\n!insertmacro MUI_LANGUAGE English\nSection\nSystem::Call "kernel32::GetTickCount() i .r0"\nSectionEnd\n' > probe.nsi
makensis -V2 -WX probe.nsi
test "$(head -c 2 probe-setup.exe)" = MZ
echo "makensis builds an installer with MUI2 and the System plugin"
keytool -genkeypair -alias probe -keyalg RSA -keysize 2048 -validity 1 -dname CN=crossbind-probe -ext EKU=codeSigning -keystore probe.p12 -storetype PKCS12 -storepass probe-pass > /dev/null 2>&1
jsign --quiet --storetype PKCS12 --keystore probe.p12 --storepass probe-pass --alias probe probe-setup.exe
jsign extract --format PEM probe-setup.exe > /dev/null
grep -q 'BEGIN PKCS7' probe-setup.exe.sig.pem
test -f /opt/licenses/jsign/NOTICE
echo "jsign signs the installer with a PKCS#12 key"
test -f /opt/licenses/hermes-LICENSE
test -f /opt/licenses/webview2-sdk/LICENSE.txt
grep -q '^#define CROSSBIND_WEBVIEW2_TARGET_VERSION L"[0-9.]*"$' /opt/crossbind/webview2/include/crossbind_webview2.h
printf '#include <windows.h>\n#include <hermes/hermes.h>\n#include "WebView2.h"\n#include "crossbind_webview2.h"\nint host(){ return facebook::hermes::makeHermesRuntime() != nullptr; }\n' > host.cpp
for pair in x64:x86_64-w64-mingw32 arm64:aarch64-w64-mingw32; do
  hermes="/opt/crossbind/hermes/${WINDOWS_HERMES_VERSION}/win32-\${pair%%:*}"
  triple="\${pair#*:}"
  "\${hermes}/bin/hermesc" -version > /dev/null
  /opt/llvm-mingw/bin/llvm-nm -C "\${hermes}/lib/libhermesvm_a.a" | grep -q ' T llvh::sys::MemoryFence()'
  "/opt/llvm-mingw/bin/\${triple}-clang++" -std=c++20 -c -I"\${hermes}/include" -I/opt/crossbind/webview2/include host.cpp -o "host-\${triple}.o"
  echo "\${triple} app: Hermes ${WINDOWS_HERMES_VERSION} with its atomics, and WebView2's headers"
done
`;

const SCRIPTS = {
    base: BASE_SCRIPT,
    web: WEB_SCRIPT,
    android: ANDROID_SCRIPT,
    'android-app': ANDROID_APP_SCRIPT,
    linux: LINUX_SCRIPT,
    windows: WINDOWS_SCRIPT,
};

function inspect(ref, format) {
    return execFileSync('docker', ['image', 'inspect', ref, '--format', format], { encoding: 'utf8' }).trim();
}

function smoke({ name, ref, arch, rust = null, offline = false, probe = null }) {
    // A published ref is an index: inspect reads the local store, so the wanted platform has to be
    // pulled first - and pulling it is itself part of what this checks. A mount takes an image the
    // store holds, so the tool image is pulled for the same platform.
    if (PUBLISHED) {
        for (const pulled of [ref, rust].filter(Boolean)) {
            execFileSync('docker', ['pull', '--platform', `linux/${arch}`, pulled], { stdio: ['ignore', 'ignore', 'pipe'] });
        }
    }
    if (rust && inspect(rust, '{{.Architecture}}') !== arch) throw new Error(`${rust} is not ${arch}`);
    const actual = inspect(ref, '{{.Architecture}}');
    if (actual !== arch) throw new Error(`${ref} is ${actual}, expected ${arch}`);
    const env = inspect(ref, '{{json .Config.Env}}');
    if (env.includes('RUSTC_BOOTSTRAP')) throw new Error(`${ref} carries RUSTC_BOOTSTRAP in Config.Env`);
    const configuredUser = inspect(ref, '{{.Config.User}}');
    if (configuredUser !== '10001:10001') throw new Error(`${ref} defaults to ${configuredUser || 'root'}, expected 10001:10001`);

    const out = execFileSync(
        'docker',
        [
            'run',
            '--rm',
            '--platform',
            `linux/${arch}`,
            '--cap-drop',
            'ALL',
            '--security-opt',
            'no-new-privileges=true',
            '--user',
            HOST_UID,
            ...(offline ? ['--network', 'none'] : []),
            ...(probe ? ['-v', `${probe}:/probe:ro`] : []),
            ...(rust ? ['--mount', `type=image,source=${rust},target=${RUST_TOOL}`] : []),
            ref,
            'sh',
            '-c',
            rust ? `${RUST_SCRIPT}${SCRIPTS[name]}` : SCRIPTS[name],
        ],
        {
            encoding: 'utf8',
            stdio: ['ignore', 'pipe', 'pipe'],
        },
    );
    return out.trim().split('\n');
}

const wanted = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const selected = wanted.length ? IMAGES.filter(({ name, arch }) => wanted.some((w) => w === name || w === `${name}:${arch}`)) : IMAGES;
if (!selected.length) {
    console.error(`smoke-images: nothing matches ${wanted.join(', ')}`);
    process.exit(1);
}

let failed = 0;
for (const image of selected) {
    const label = `${image.name}:${image.arch}`;
    try {
        const lines = smoke(image);
        console.log(`PASS ${label}`);
        lines.forEach((line) => console.log(`     ${line}`));
    } catch (e) {
        failed += 1;
        console.error(`FAIL ${label}`);
        console.error(`     ${(e.stderr?.toString() || e.message).trim().split('\n').slice(-6).join('\n     ')}`);
    }
}
console.log(`\nsmoke-images: ${selected.length - failed}/${selected.length} passed`);
process.exit(failed ? 1 : 0);
