export interface CrossbindProbe {
    add(left: number, right: number): number;
    copy(bytes: Uint8Array): Uint8Array;
}

// Call from a native scene's onLoad. The browser preview has no JSB global.
export function runProbe(): Uint8Array {
    const api = (globalThis as typeof globalThis & { crossbindProbe?: CrossbindProbe }).crossbindProbe;
    if (!api) throw new Error('Missing native crossbindProbe');
    if (api.add(19, 23) !== 42) throw new Error('Invalid native sum');
    return api.copy(new Uint8Array([0xC3, 0xA7, 0, 0x61]));
}
