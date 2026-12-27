import { Color } from 'three/src/math/Color.js';

let sequence = 0;
const members = Symbol('scenes');
const changed = Symbol('changed');
const data = Symbol('snapshot');
const update = Symbol('update');
const center = [0, 1.6, -2];
const origin = [0, 0, 0];

function colorOf(color) {
    if (typeof color === 'string') {
        if (/^#[0-9a-f]{6}$/i.test(color)) return color.toLowerCase();
        const name = color.toLowerCase();
        if (Object.hasOwn(Color.NAMES, name)) return '#' + Color.NAMES[name].toString(16).padStart(6, '0');
    }
    throw new TypeError('xr: expected a #rrggbb color or CSS color name');
}

function vector(name, value, positive = false) {
    if (!Array.isArray(value) || value.length !== 3 || ![0, 1, 2].every(i =>
        Number.isFinite(value[i]) && Math.abs(value[i]) <= 1e6 && (!positive || value[i] > 0))) {
        throw new TypeError(`xr: invalid ${name}, expected three ${positive ? 'positive ' : ''}numbers within ±1,000,000`);
    }
    // Keep mutations observable. Changes go through the setters, even for a single axis.
    return Object.freeze([...value]);
}

class Node {
    [members] = new Set();
    #defaultColor;

    constructor(type, { id = `xr-${++sequence}`, color }, fallback) {
        if (typeof id !== 'string' || !id || id.includes('\0') || new TextEncoder().encode(id).length > 128) {
            throw new TypeError('xr: id must be a nonempty string of at most 128 UTF-8 bytes');
        }
        this[data] = Object.freeze({ type, id, color: colorOf(color === undefined ? fallback : color) });
        this.#defaultColor = fallback;
    }

    get id() { return this[data].id; }
    get color() { return this[data].color; }
    set color(value = this.#defaultColor) { this[update]('color', colorOf(value)); }

    [update](key, value) {
        if (this[data][key] === value) return;
        // Unchanged nodes keep their identity across snapshots. A renderer can skip those meshes.
        this[data] = Object.freeze({ ...this[data], [key]: value });
        for (const scene of this[members]) scene[changed]();
    }
}

class Object3D extends Node {
    #select;
    constructor(type, options, fallback) {
        super(type, options, fallback);
        this.position = options.position;
        this.rotation = options.rotation;
        this.onSelect = options.onSelect;
    }
    get position() { return this[data].position; }
    set position(value = center) { this[update]('position', vector('position', value)); }
    get rotation() { return this[data].rotation; }
    set rotation(value = origin) { this[update]('rotation', vector('rotation', value)); }
    get onSelect() { return this.#select; }
    set onSelect(fn) {
        if (fn !== undefined && typeof fn !== 'function') throw new TypeError('xr: onSelect must be a function');
        this.#select = fn;
    }
}

export class Box extends Object3D {
    constructor(options = {}) {
        super('box', options, '#ff6600');
        this.size = options.size;
    }
    get size() { return this[data].size; }
    set size(value = 0.4) {
        this[update]('size', vector('size', typeof value === 'number' ? [value, value, value] : value, true));
    }
}

export class Text extends Object3D {
    constructor(options = {}) {
        super('text', options, '#ffffff');
        this.text = options.text;
        this.size = options.size;
    }
    get text() { return this[data].text; }
    set text(value) {
        if (typeof value !== 'string' || /[\r\n\0]/.test(value) || value.length > 256) {
            throw new TypeError('xr: text must be a single line up to 256 characters');
        }
        this[update]('text', value);
    }
    get size() { return this[data].size; }
    set size(value = 0.1) {
        if (!Number.isFinite(value) || value <= 0 || value > 1e6) throw new TypeError('xr: invalid text size');
        this[update]('size', value);
    }
}

export class Sky extends Node {
    constructor(options = {}) { super('sky', options, '#87ceeb'); }
}

export class Scene {
    #nodes = new Map();
    #listeners = new Set();
    #snapshot;

    add(...nodes) {
        const next = new Map(this.#nodes);
        for (const node of nodes) {
            if (!(node instanceof Node)) throw new TypeError('xr: expected a Box, Text or Sky');
            if (next.has(node.id) && next.get(node.id) !== node) throw new Error(`xr: duplicate id ${node.id}`);
            next.set(node.id, node);
        }
        const skies = [...next.values()].filter(node => node instanceof Sky).length;
        if (skies > 1) throw new Error('xr: a scene can have only one Sky');
        if (next.size - skies > 1024) throw new Error('xr: too many scene objects');
        this.#nodes = next;
        for (const node of nodes) node[members].add(this);
        this[changed]();
        return this;
    }

    remove(...nodes) {
        for (const node of nodes) {
            if (this.#nodes.get(node.id) !== node) continue;
            this.#nodes.delete(node.id);
            node[members].delete(this);
        }
        this[changed]();
        return this;
    }

    get(id) { return this.#nodes.get(id); }

    snapshot() {
        if (!this.#snapshot) {
            let background = '#101828';
            const objects = [];
            for (const node of this.#nodes.values()) {
                if (node instanceof Sky) background = node.color;
                else objects.push(node[data]);
            }
            this.#snapshot = Object.freeze({ background, objects: Object.freeze(objects) });
        }
        return this.#snapshot;
    }

    [changed]() {
        this.#snapshot = undefined;
        for (const fn of this.#listeners) fn();
    }
    watch(fn) {
        this.#listeners.add(fn);
        return () => this.#listeners.delete(fn);
    }
}
