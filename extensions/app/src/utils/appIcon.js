// An app's icon: app({ icon }) in crossbind.config.js, one square PNG the build makes each platform's icons from. Every size
// is resampled with a three-lobed Lanczos filter on premultiplied colors, as Tauri resizes icons.
import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';
export { resize, windowsIcon };
import { getContentHash, resize, windowsIcon } from '../crossbind.js';

// A macOS .icns: each kind of entry and the size of the PNG it holds.
const ICNS_ENTRIES = [['icp4', 16], ['icp5', 32], ['ic11', 32], ['ic12', 64], ['ic07', 128], ['ic13', 256], ['ic08', 256],
    ['ic14', 512], ['ic09', 512], ['ic10', 1024]];
const LINUX_SIZE = 512;
// Xcode makes an iOS app's every size from this one.
const IOS_SIZE = 1024;
// An Android launcher icon's foreground at each density is 108 dp, of which the launcher's mask shows the middle 72.
const ANDROID_FOREGROUNDS = { mdpi: 108, hdpi: 162, xhdpi: 216, xxhdpi: 324, xxxhdpi: 432 };
const ANDROID_SHOWN = 72 / 108;
const WHITE = { red: 255, green: 255, blue: 255 };

// The app's icon, read and checked; none without app({ icon }).
export function readAppIcon(config) {
    const { icon } = config.app;
    if (icon === undefined) return null;
    if (typeof icon !== 'string' || !icon) {
        throw new Error(`crossbind: app({ icon }) ${JSON.stringify(icon)} is no path to a PNG file, as 'icon.png' is.`);
    }
    const file = path.resolve(config.paths.project, icon);
    if (!fs.existsSync(file)) throw new Error(`crossbind: app({ icon }) names ${file}, which does not exist.`);
    let bytes;
    let image;
    try {
        bytes = fs.readFileSync(file);
        image = PNG.sync.read(bytes);
    } catch (error) {
        throw new Error(`crossbind: app({ icon }) ${file} is no PNG image: ${error.message}.`, { cause: error });
    }
    if (image.width !== image.height) {
        throw new Error(`crossbind: app({ icon }) ${file} is ${image.width} × ${image.height} pixels; an app's icon is square, at best 1024 × 1024.`);
    }
    return { file, hash: getContentHash(bytes), image: { width: image.width, height: image.height, data: image.data } };
}

function centered(image, canvas, size) {
    const inner = resize(image, size);
    const out = Buffer.alloc(canvas * canvas * 4);
    const offset = Math.floor((canvas - size) / 2);
    for (let y = 0; y < size; y++) inner.data.copy(out, ((y + offset) * canvas + offset) * 4, y * size * 4, (y + 1) * size * 4);
    return { width: canvas, height: canvas, data: out };
}

const png = (image, options) => PNG.sync.write(image, options);

// A macOS app's icon file, which its Info.plist names.
export function macIcon(icon) {
    const pngs = new Map();
    const entries = ICNS_ENTRIES.map(([type, size]) => {
        if (!pngs.has(size)) pngs.set(size, png(resize(icon.image, size)));
        return chunk(type, pngs.get(size));
    });
    return chunk('icns', Buffer.concat(entries));
}

// An .icns chunk: its type, its length with these eight bytes, and what it holds.
function chunk(type, data) {
    const header = Buffer.alloc(8);
    header.write(type, 0, 'latin1');
    header.writeUInt32BE(data.length + 8, 4);
    return Buffer.concat([header, data]);
}

// A Linux app's window icon.
export const linuxIcon = (icon) => png(resize(icon.image, LINUX_SIZE));

// A logo of a Windows app's MSIX package, square, at the size its manifest gives it.
export const windowsLogo = (icon, size) => png(resize(icon.image, size));

// The one image an iOS app's asset catalog holds, on white and without an alpha channel, which the App Store refuses
// even when every pixel is opaque.
export const iosIcon = (icon) => png(resize(icon.image, IOS_SIZE), { colorType: 2, bgColor: WHITE });

// An Android app's adaptive icon: its foreground at each density, with the whole icon in what the mask shows; its
// background is white.
export const androidIcons = (icon) => Object.fromEntries(Object.entries(ANDROID_FOREGROUNDS).map(([density, size]) => [
    `mipmap-${density}/ic_launcher_foreground.png`, png(centered(icon.image, size, Math.round(size * ANDROID_SHOWN))),
]));
