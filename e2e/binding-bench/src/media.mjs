// Deterministic inputs. Alpha is opaque so lossless encoding preserves all RGB bytes.
export function pixels(width, height) {
    const rgba = new Uint8Array(width * height * 4);
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const i = (y * width + x) * 4;
            rgba[i] = 255 * x / width;
            rgba[i + 1] = 255 * y / height;
            rgba[i + 2] = (x ^ y) + 37 * Math.sin(x * y / 5000);
            rgba[i + 3] = 255;
        }
    }
    return rgba;
}

export function stereo(frames) {
    const bytes = new Uint8Array(frames * 4);
    const view = new DataView(bytes.buffer);
    for (let i = 0; i < frames; ++i) {
        const t = i / 48000;
        view.setInt16(4 * i, 32000 * Math.sin(2 * Math.PI * 440 * t), true);
        view.setInt16(4 * i + 2, 30500 * Math.sin(2 * Math.PI * (659 + 350 * t) * t), true);
    }
    return bytes;
}

export function mono(input, output) {
    const src = new DataView(input.buffer, input.byteOffset, input.byteLength);
    const dst = new DataView(output.buffer, output.byteOffset, output.byteLength);
    let last = 0, previous = 0;
    for (let i = 0; i < input.length; i += 4) {
        const mixed = (src.getInt16(i, true) + src.getInt16(i + 2, true)) / 2;
        const filtered = (mixed / 4 + last / 2 + previous / 4) * 1.5;
        dst.setInt16(i / 2, Math.max(-32768, Math.min(32767, filtered)), true);
        previous = last;
        last = mixed;
    }
    return output;
}
