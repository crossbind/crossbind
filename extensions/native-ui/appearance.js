// Keep CSS on the page anchor separate from the native view's appearance.
// The wire format contains only bounded numbers and canonical hex colours.
const names = new Set(['backgroundColor', 'color', 'borderRadius', 'border', 'shadow', 'opacity', 'fontSize', 'fontWeight']);
const weights = { regular: 400, medium: 500, semibold: 600, bold: 700 };

function invalid(field) {
    throw new TypeError('native-ui: invalid nativeStyle.' + field);
}

function hex(value, key) {
    if (typeof value !== 'string' || !/^#[0-9a-f]{6}(?:[0-9a-f]{2})?$/i.test(value)) invalid(key);
    return value.toLowerCase();
}

function color(out, key, value) {
    if (typeof value === 'string') out[key] = hex(value, key);
    else {
        if (!value || typeof value !== 'object' || Array.isArray(value)
            || Object.keys(value).some(k => k !== 'light' && k !== 'dark')) invalid(key);
        out[key] = hex(value.light, key);
        const dark = hex(value.dark, key);
        if (dark !== out[key]) out[key + 'Dark'] = dark;
    }
}

function number(value, key, min, max) {
    if (!Number.isFinite(value) || value < min || value > max) invalid(key);
    return value;
}

export function appearance(style, type) {
    if (style === undefined) return;
    if (!style || typeof style !== 'object' || Array.isArray(style)) invalid('object');
    for (const key of Object.keys(style)) if (!names.has(key)) invalid(key);
    const out = {};
    const { backgroundColor, color: foreground, borderRadius, border, shadow, opacity, fontSize, fontWeight } = style;
    if (backgroundColor !== undefined) color(out, 'backgroundColor', backgroundColor);
    if (borderRadius !== undefined) out.borderRadius = number(borderRadius, 'borderRadius', 0, 1024);
    if (border !== undefined) {
        if (!border || typeof border !== 'object' || Array.isArray(border)
            || Object.keys(border).some(k => k !== 'width' && k !== 'color')) invalid('border');
        out.borderWidth = number(border.width, 'border.width', 0, 64);
        color(out, 'borderColor', border.color);
    }
    if (shadow !== undefined) out.shadow = number(shadow, 'shadow', 0, 32);
    if (opacity !== undefined) out.opacity = number(opacity, 'opacity', 0, 1);
    if (foreground !== undefined || fontSize !== undefined || fontWeight !== undefined) {
        if (!['text', 'input', 'button', 'picker', 'switch'].includes(type)) invalid('typography');
        if (foreground !== undefined) color(out, 'color', foreground);
        if (fontSize !== undefined) out.fontSize = number(fontSize, 'fontSize', 1, 256);
        if (fontWeight !== undefined) {
            const weight = typeof fontWeight === 'string' && Object.hasOwn(weights, fontWeight) ? weights[fontWeight] : fontWeight;
            if (!Number.isInteger(weight) || weight % 100) invalid('fontWeight');
            out.fontWeight = number(weight, 'fontWeight', 100, 900);
        }
    }
    if (Object.keys(out).length) return out;
}

export function sameAppearance(a, b) {
    if (!a || !b) return a === b;
    const keys = Object.keys(a);
    return keys.length === Object.keys(b).length && keys.every(key => a[key] === b[key]);
}
