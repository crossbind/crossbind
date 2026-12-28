import fs from 'node:fs';

// Inspect the program headers even on a host without readelf. Large game exports stay on disk.
export function checkProgram(source, { target, machine, abi = [0, 3], loader, libraries = [], allowStatic = false }) {
    const fd = Buffer.isBuffer(source) ? null : fs.openSync(source, 'r');
    const invalid = detail => { throw new Error('Expected a ' + target + ' ELF executable. ' + detail); };
    try {
        const size = fd === null ? source.length : fs.fstatSync(fd).size;
        const range = (offset, length) => {
            if (offset > size || length > size - offset) invalid('Segment extends beyond the file.');
        };
        const read = (offset, length) => {
            range(offset, length);
            if (fd === null) return source.subarray(offset, offset + length);
            const bytes = Buffer.alloc(length);
            if (fs.readSync(fd, bytes, 0, length, offset) !== length) invalid('Short read.');
            return bytes;
        };
        const header = read(0, 64);
        if (header.toString('latin1', 0, 7) !== '\x7fELF\x02\x01\x01' || !abi.includes(header[7])
            || ![2, 3].includes(header.readUInt16LE(16)) || header.readUInt16LE(18) !== machine
            || header.readUInt32LE(20) !== 1 || header.readUInt16LE(52) !== 64
            || header.readBigUInt64LE(32) < 64n || header.readUInt16LE(54) !== 56) invalid('Invalid ELF64 header.');

        const entry = header.readBigUInt64LE(24);
        const table = read(Number(header.readBigUInt64LE(32)), header.readUInt16LE(56) * 56);
        const loads = [];
        let interp, dynamic;
        for (let i = 0; i < table.length; i += 56) {
            const type = table.readUInt32LE(i);
            const offset = Number(table.readBigUInt64LE(i + 8));
            const length = Number(table.readBigUInt64LE(i + 32));
            if (type === 1) { // PT_LOAD
                range(offset, length);
                const address = table.readBigUInt64LE(i + 16);
                if (BigInt(length) > table.readBigUInt64LE(i + 40)) invalid('Invalid PT_LOAD size.');
                loads.push({ offset, address, end: address + BigInt(length), executable: table.readUInt32LE(i + 4) & 1 });
            } else if (type === 3) { // PT_INTERP
                if (interp || length !== loader.length + 1 || !read(offset, length).equals(Buffer.from(loader + '\0'))) {
                    invalid('Expected loader ' + loader);
                }
                interp = true;
            } else if (type === 2) { // PT_DYNAMIC
                range(offset, length);
                // Bound the work even for malformed, multi-gigabyte game exports.
                if (dynamic || length % 16 || length > 1024 * 1024) invalid('Invalid PT_DYNAMIC.');
                dynamic = { offset, length, address: table.readBigUInt64LE(i + 16) };
            }
        }
        if (!entry || !loads.some(s => s.executable && entry >= s.address && entry < s.end)) {
            invalid('Entry point outside executable PT_LOAD.');
        }
        if (!interp && !allowStatic) invalid('Missing loader ' + loader);
        if (!dynamic) {
            if (interp || libraries.length) invalid('Missing PT_DYNAMIC.');
            return;
        }

        // DT_STRTAB is a virtual address. Resolve it through a file-backed load segment,
        // so stray strings elsewhere in the file cannot stand in for DT_NEEDED entries.
        const mapped = (address, length) => loads.find(s => address >= s.address && address + length <= s.end);
        const segment = mapped(dynamic.address, BigInt(dynamic.length));
        if (!segment || segment.offset + Number(dynamic.address - segment.address) !== dynamic.offset) {
            invalid('Unmapped PT_DYNAMIC.');
        }
        const records = read(dynamic.offset, dynamic.length);
        let address, length, terminated = false;
        const needed = [];
        for (let i = 0; i < records.length; i += 16) {
            const tag = records.readBigUInt64LE(i);
            const value = records.readBigUInt64LE(i + 8);
            if (tag === 0n) { terminated = true; break; }
            if (tag === 1n) needed.push(value);
            if (tag === 5n) address = value;
            if (tag === 10n) length = value;
        }
        if (!terminated) invalid('Unterminated PT_DYNAMIC.');
        if (needed.length && !interp) invalid('Missing loader ' + loader);
        if (!libraries.length) return;
        const strings = address && length && mapped(address, length);
        if (!strings) invalid('Invalid dynamic string table.');
        const start = strings.offset + Number(address - strings.address);
        for (const library of libraries) {
            const name = Buffer.from(library + '\0');
            if (!needed.some(index => index + BigInt(name.length) <= length && read(start + Number(index), name.length).equals(name))) {
                invalid('Missing DT_NEEDED ' + library);
            }
        }
    } finally {
        if (fd !== null) fs.closeSync(fd);
    }
}
