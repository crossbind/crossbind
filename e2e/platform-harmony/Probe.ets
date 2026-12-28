import cpp from 'libcppprobe.so';
import rust from 'librustprobe.so';

export function runProbe(): number {
    const first: number = cpp.add(-5, 47);
    const second: number = rust.add(17, 25);
    if (first !== 42 || second !== first) throw new Error('Unexpected native sum');

    const input = new Uint8Array([0xc4, 0xb0, 0, 0x41]);
    const a = new Uint8Array(cpp.copy(input.buffer));
    const b = new Uint8Array(rust.copy(a.buffer));
    input[0] = 0;
    a[1] = 0;
    if (a[0] !== 0xc4 || b[1] !== 0xb0 || b[2] !== 0 || b[3] !== 0x41) {
        throw new Error('Unexpected native bytes');
    }
    return second;
}
