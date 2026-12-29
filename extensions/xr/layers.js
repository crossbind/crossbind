function dimensions(width, height) {
    return [width, height].every(n => Number.isInteger(n) && n > 0 && n <= 2048);
}

function vector(values, count, positive = false) {
    return Array.isArray(values) && values.length === count && [...values].every(n =>
        Number.isFinite(n) && Math.abs(n) <= 1e6 && (!positive || n > 0));
}

// Snapshot the input at session startup. A later application edit cannot affect a compositor redraw.
export function checkedLayers(layers, copy = false) {
    if (layers === undefined) return;
    if (!Array.isArray(layers) || layers.length > 4) throw new RangeError('xr: expected at most four panel layers');
    const out = [], ids = new Set();
    let total = 0;
    for (const input of layers) {
        const { id, width, height, pixels, position = [0, 1.6, -2], rotation = [0, 0, 0], size } = input ?? {};
        if (!id || typeof id !== 'string' || id.includes('\0') || new TextEncoder().encode(id).length > 128 || ids.has(id)) {
            throw new TypeError('xr: expected unique panel ids of at most 128 UTF-8 bytes');
        }
        ids.add(id);
        if (!dimensions(width, height) || (total += width * height) > 4194304 ||
            !(pixels instanceof Uint8Array) || pixels.byteLength !== width * height * 4) {
            throw new RangeError('xr: invalid RGBA8 layer or exceeded 2048x2048 pixel budget');
        }
        if (!vector(size, 2, true) || !vector(position, 3) || !vector(rotation, 3)) {
            throw new TypeError('xr: expected positive layer size in metres and a finite position and rotation');
        }
        out.push({
            id, width, height, position: [...position], rotation: [...rotation], size: [...size],
            pixels: copy ? new Uint8Array(pixels) : pixels,
        });
    }
    return out;
}

/** Read a static panel from a 2D canvas. Pixel coordinates start at the top left. */
export function panelFromCanvas(canvas, options) {
    const { width, height } = canvas;
    if (!dimensions(width, height)) throw new RangeError('xr: layer canvas dimensions must be 1–2048 pixels per side');
    const context = canvas.getContext('2d');
    if (!context) throw new TypeError('xr: panel needs a 2D canvas');
    const { data } = context.getImageData(0, 0, width, height);
    return checkedLayers([{ ...options, width, height, pixels: new Uint8Array(data.buffer, data.byteOffset, data.byteLength) }])[0];
}
