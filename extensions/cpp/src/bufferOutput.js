// The intrinsic getters ignore shadowed byteOffset, buffer and byteLength
// properties. Use the backing store's actual flags for the same reason.
const getter = (proto, name) => Object.getOwnPropertyDescriptor(proto, name)?.get;
const fixed = ArrayBuffer.prototype;
const resizable = getter(fixed, 'resizable');
const byteLength = getter(fixed, 'byteLength');
const kind = getter(Object.getPrototypeOf(Uint8Array.prototype), Symbol.toStringTag);

function getters(proto) {
    return { buffer: getter(proto, 'buffer'), offset: getter(proto, 'byteOffset'), length: getter(proto, 'byteLength') };
}
const typed = getters(Object.getPrototypeOf(Uint8Array.prototype));
const data = getters(DataView.prototype);

function rangeOf(view) {
    if (!ArrayBuffer.isView(view)) throw new TypeError('crossbind: expected a view');
    const access = kind.call(view) === undefined ? data : typed;
    const buffer = access.buffer.call(view);
    // The ArrayBuffer getter rejects SharedArrayBuffer, including other realms.
    const capacity = byteLength.call(buffer);
    if (resizable?.call(buffer)) throw new TypeError('crossbind: expected a fixed ArrayBuffer');
    const start = access.offset.call(view);
    const length = access.length.call(view);
    if (start > 0x7fffffff || length > 0x7fffffff || length > capacity - start) {
        throw new RangeError('crossbind: view range exceeds binding limits');
    }
    // Detached typed arrays also report zero, including on engines without
    // ArrayBuffer.prototype.detached. Validate that case by constructing a view.
    if (!length) new Uint8Array(buffer, start, 0);
    return { buffer, start, length };
}

// Resolve the private operation once per module. Worker and WebView proxies
// synthesize arbitrary property reads. Never call through such a proxy.
function bindCopy(module, name, operation) {
    const descriptor = Object.getOwnPropertyDescriptor(module, name);
    if (typeof descriptor?.value !== 'function') {
        throw new TypeError(`crossbind: ${operation} needs a local buffer binding`);
    }
    // Fetch through the local module so the normal Wasm exception decoder
    // runs. Calling descriptor.value directly would bypass its wrapper.
    const copy = module[name];
    return function copyRange(handle, view) {
        const { buffer, start, length } = rangeOf(view);
        const copied = copy(handle, buffer, start, length);
        if (copied !== length) throw new Error(`crossbind: incomplete synchronous ${operation}`);
        return copied;
    };
}

export function bindBufferReader(module) {
    return bindCopy(module, '__crossbindReadBufferInto', 'readBufferInto');
}

export function bindBufferWriter(module) {
    return bindCopy(module, '__crossbindWriteBufferFrom', 'writeBufferFrom');
}

// The caller's output storage never crosses the worker or page boundary.
// Remote modules already return independent bytes via readBuffer. Validate
// the reply and re-open the target range after waiting (it may be detached).
export async function readBufferIntoAsync(module, source, destination) {
    const { buffer, start, length } = rangeOf(destination);
    const result = await module.readBuffer(source, length);
    if (kind.call(result) !== 'Uint8Array' || typed.length.call(result) !== length) {
        throw new TypeError('crossbind: invalid readBuffer reply');
    }
    new Uint8Array(buffer, start, length).set(result);
    return length;
}
