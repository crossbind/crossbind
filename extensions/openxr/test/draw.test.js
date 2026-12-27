import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

// The Android SDK's emulator includes SwiftShader for macOS. Ubuntu CI
// supplies Mesa instead. Both run headless and use the real GL ES shaders.
function egl() {
    if (process.platform === 'linux') {
        const jni = join(process.env.JAVA_HOME || '/usr/lib/jvm/default-java', 'include');
        if (!['/usr/include/EGL/egl.h', '/usr/include/GLES3/gl3.h', join(jni, 'jni.h')].every(existsSync)) return;
        return {
            includes: [`-I${jni}`, `-I${jni}/linux`],
            libs: ['-lEGL', '-lGLESv2', '-ldl'],
            env: { EGL_PLATFORM: 'surfaceless', LIBGL_ALWAYS_SOFTWARE: 'true' },
        };
    }
    const sdk = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT;
    if (process.platform !== 'darwin' || !sdk) return;
    const lib = join(sdk, 'emulator/lib64/gles_angle');
    const ndk = join(sdk, 'ndk');
    if (!existsSync(join(lib, 'libswiftshader_libEGL.dylib')) || !existsSync(ndk)) return;
    const headers = readdirSync(ndk).sort().reverse()
        .map(version => join(ndk, version, 'toolchains/llvm/prebuilt/darwin-x86_64/sysroot/usr/include'))
        .find(path => existsSync(join(path, 'jni.h')));
    if (!headers) return;
    return {
        includes: ['-idirafter', headers],
        libs: [`-L${lib}`, `-Wl,-rpath,${lib}`, '-lswiftshader_libEGL', '-lswiftshader_libGLESv2'],
        env: { ANGLE_DEFAULT_PLATFORM: 'swiftshader' },
    };
}

test('the OpenXR framebuffer renders boxes, glyphs, sky and passthrough in OpenGL ES', t => {
    const config = egl();
    if (!config) {
        const reason = 'requires Mesa and JDK headers on Linux or Android SDK SwiftShader and NDK headers on macOS';
        if (process.env.CROSSBIND_XR_EGL === '1') throw new Error(reason);
        return t.skip(reason);
    }
    const cwd = import.meta.dirname;
    const work = mkdtempSync(join(cwd, '.draw-test-'));
    t.after(() => rmSync(work, { recursive: true, force: true }));
    const executable = join(work, 'draw');
    execFileSync(process.env.CXX || 'c++', [
        '-std=c++20', '-DXR_USE_PLATFORM_ANDROID', '-I../native', ...config.includes,
        'draw.cpp', '../native/graphics.cpp', '../native/draw.cpp', '../native/scene.cpp',
        ...config.libs, '-o', executable,
    ], { cwd });
    execFileSync(executable, [], { cwd: work, env: { ...process.env, ...config.env }, stdio: 'pipe', timeout: 30000 });
});
