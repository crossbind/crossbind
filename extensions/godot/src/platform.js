import fs from 'node:fs';

// Apple feature tags select a universal library or an XCFramework. Other tags identify one machine.
export const GODOT_ARCHS = { arm64: 'arm64', x64: 'x86_64' };
// Many a TV runs 32-bit code alone.
export const ANDROID_ABIS = { arm64: 'arm64-v8a', x64: 'x86_64', arm: 'armeabi-v7a' };
const platforms = {
    android: { name: 'Android', ending: 'so', template: (type) => `android_${type}.apk` },
    ios: { name: 'iOS', ending: 'a', template: () => 'ios.zip' },
    macos: { name: 'macOS', ending: 'dylib', template: () => 'macos.zip' },
    windows: { name: 'Windows Desktop', ending: 'dll', template: (type, cpu) => `windows_${type}_${cpu}.exe` },
    linux: { name: 'Linux', ending: 'so', template: (type, cpu) => `linux_${type}.${cpu}` },
};

export function platformOf(platform) {
    if (!Object.hasOwn(platforms, platform)) throw new Error(`crossbind: unsupported Godot platform ${platform}.`);
    return platforms[platform];
}

export function cpuOf({ platform, arch }) {
    if (platform === 'macos' || platform === 'ios') return;
    if (platform === 'android' && arch === 'arm') return 'arm32';
    if (!Object.hasOwn(GODOT_ARCHS, arch)) throw new Error(`crossbind: unsupported Godot architecture ${arch} for ${platform}.`);
    return GODOT_ARCHS[arch];
}

export const libraryOf = (platform) => `libcrossbind.${platformOf(platform).ending}`;

// Read just the headers. An executable with the PCK embedded can be larger than a Node Buffer.
function matches({ platform, arch }, file, library) {
    const bytes = Buffer.alloc(64);
    if (fs.readSync(file, bytes, 0, 64, 0) !== 64) return false;
    if (platform === 'windows') {
        const pe = bytes.readUInt32LE(60);
        if (bytes.readUInt16LE(0) !== 0x5a4d || pe < 64 || fs.readSync(file, bytes, 0, 24, pe) !== 24) return false;
        const flags = bytes.readUInt16LE(22);
        return bytes.readUInt32LE(0) === 0x4550 && bytes.readUInt16LE(4) === { x64: 0x8664, arm64: 0xaa64 }[arch]
            && Boolean(flags & 2) && Boolean(flags & 0x2000) === library;
    }
    // A position-independent executable is ET_DYN like a shared library, with an entry point.
    const type = bytes.readUInt16LE(16);
    return (platform === 'linux' || platform === 'android') && bytes.readUInt32BE(0) === 0x7f454c46 && bytes[4] === (arch === 'arm' ? 1 : 2) && bytes[5] === 1
        && (library ? type === 3 : type === 2 || (type === 3 && bytes.readBigUInt64LE(24) !== 0n))
        && bytes.readUInt16LE(18) === { x64: 62, arm64: 183, arm: 40 }[arch];
}

export function assertBinary(target, path, kind) {
    const file = fs.openSync(path, 'r');
    try {
        if (!matches(target, file, kind === 'library')) throw new Error(`crossbind: expected a ${target.platform} ${target.arch} ${kind} at ${path}.`);
    } finally {
        fs.closeSync(file);
    }
}
