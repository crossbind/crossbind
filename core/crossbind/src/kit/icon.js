// Resample in premultiplied colors with a three-lobed Lanczos filter.
import fs from 'node:fs';
import { PNG } from 'pngjs';

// A Windows .ico's sizes, each a PNG.
const ICO_SIZES = [16, 24, 32, 48, 64, 256];

function lanczos3(x) {
    if (x === 0) return 1;
    if (x <= -3 || x >= 3) return 0;
    const px = Math.PI * x;
    return (3 * Math.sin(px) * Math.sin(px / 3)) / (px * px);
}

// For each pixel along one axis of the resized image, the first pixel of the original it takes and their weights.
function contributions(from, to) {
    const scale = from / to;
    // Shrinking widens the filter, so every pixel of the original counts.
    const stretch = Math.max(scale, 1);
    return Array.from({ length: to }, (_, index) => {
        const center = (index + 0.5) * scale;
        const first = Math.max(0, Math.ceil(center - 3 * stretch - 0.5));
        const last = Math.min(from - 1, Math.floor(center + 3 * stretch - 0.5));
        const weights = Array.from({ length: last - first + 1 }, (__, k) => lanczos3((first + k + 0.5 - center) / stretch));
        const total = weights.reduce((sum, weight) => sum + weight, 0);
        return { first, weights: weights.map((weight) => weight / total) };
    });
}

// One pass along x: each row of `width` pixels becomes `size` pixels, written to the output transposed, so the second
// pass along y is the same pass again.
function pass(source, width, height, size) {
    const out = new Float32Array(size * height * 4);
    contributions(width, size).forEach(({ first, weights }, x) => {
        for (let y = 0; y < height; y++) {
            const row = y * width;
            const at = (x * height + y) * 4;
            for (let k = 0; k < weights.length; k++) {
                const from = (row + first + k) * 4;
                out[at] += weights[k] * source[from];
                out[at + 1] += weights[k] * source[from + 1];
                out[at + 2] += weights[k] * source[from + 2];
                out[at + 3] += weights[k] * source[from + 3];
            }
        }
    });
    return out;
}

export function resize(image, size) {
    if (image.width === size) return image;
    const { width, height, data } = image;
    // Premultiplied, so the color of a transparent pixel does not bleed into its neighbors.
    const source = new Float32Array(width * height * 4);
    for (let i = 0; i < data.length; i += 4) {
        const alpha = data[i + 3] / 255;
        source[i] = data[i] * alpha;
        source[i + 1] = data[i + 1] * alpha;
        source[i + 2] = data[i + 2] * alpha;
        source[i + 3] = data[i + 3];
    }
    const resized = pass(pass(source, width, height, size), height, size, size);
    const out = Buffer.alloc(size * size * 4);
    const clamp = (value) => Math.min(255, Math.max(0, Math.round(value)));
    for (let i = 0; i < out.length; i += 4) {
        // The filter overshoots now and then; the colors divide by what it gave, the alpha is clamped.
        const alpha = resized[i + 3];
        out[i + 3] = clamp(alpha);
        if (out[i + 3] === 0) continue;
        out[i] = clamp((resized[i] * 255) / alpha);
        out[i + 1] = clamp((resized[i + 1] * 255) / alpha);
        out[i + 2] = clamp((resized[i + 2] * 255) / alpha);
    }
    return { width: size, height: size, data: out };
}

const png = (image) => PNG.sync.write(image);
// A Windows app's icon, which its executable carries.
export function windowsIcon(icon) {
    const images = ICO_SIZES.map((size) => png(resize(icon.image, size)));
    const header = Buffer.alloc(6 + 16 * images.length);
    header.writeUInt16LE(1, 2);
    header.writeUInt16LE(images.length, 4);
    let offset = header.length;
    images.forEach((image, index) => {
        const at = 6 + 16 * index;
        // A width and height of 0 stand for 256.
        header.writeUInt8(ICO_SIZES[index] % 256, at);
        header.writeUInt8(ICO_SIZES[index] % 256, at + 1);
        header.writeUInt16LE(1, at + 4);
        header.writeUInt16LE(32, at + 6);
        header.writeUInt32LE(image.length, at + 8);
        header.writeUInt32LE(offset, at + 12);
        offset += image.length;
    });
    return Buffer.concat([header, ...images]);
}

function read(file) {
    const image = PNG.sync.read(fs.readFileSync(file));
    if (image.width !== image.height) throw new Error('crossbind: an icon must be square.');
    return image;
}

export const iconIco = (file) => windowsIcon({ image: read(file) });
export function iconPng(file, size) {
    if (!Number.isSafeInteger(size) || size <= 0) throw new Error('crossbind: an icon needs a positive integer size.');
    return png(resize(read(file), size));
}
