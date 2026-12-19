import { bindBufferReader, bindBufferWriter, readBufferIntoAsync } from '@crossbind/extension-cpp/src/bufferOutput.js';
import { bufferOutputPreamble } from '@crossbind/extension-cpp/src/bufferOutputPreamble.js';

declare const module: { readBuffer(handle: object, length: number): Promise<Uint8Array> };
declare const source: object;
const lines: string[] = bufferOutputPreamble();
const read = bindBufferReader(module);
const write = bindBufferWriter(module);
const written: number = write(source, new Uint8Array(32));
// @ts-expect-error Require a view for the byte range.
write(source, new ArrayBuffer(32));
const size: number = read(source, new DataView(new ArrayBuffer(32)));
const done: Promise<number> = readBufferIntoAsync(module, source, new Uint16Array(16));
// @ts-expect-error A raw buffer has no view range.
read(source, new ArrayBuffer(32));
// @ts-expect-error Remote reads complete asynchronously.
const early: number = readBufferIntoAsync(module, source, new Uint8Array(8));
void [lines, written, size, done, early];
