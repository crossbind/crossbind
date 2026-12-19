/** Bind only to a local module built with the output preamble. Returns the number of bytes written synchronously. */
export declare function bindBufferReader(module: object): (source: object, destination: ArrayBufferView) => number;

/** Copy a fixed view synchronously into local allocBuffer storage. No input reference is retained. */
export declare function bindBufferWriter(module: object): (destination: object, source: ArrayBufferView) => number;

/** Copy a remote readBuffer reply into a local view, without transferring its backing store. */
export declare function readBufferIntoAsync(
    module: { readBuffer(source: object, length: number): Uint8Array | Promise<Uint8Array> },
    source: object, destination: ArrayBufferView,
): Promise<number>;
