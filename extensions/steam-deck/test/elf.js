// One static, executable load segment. Tests inspect the header without running the program.
export function executable(machine = 62) {
    const elf = Buffer.alloc(288);
    elf.write('\x7fELF\x02\x01\x01');
    elf.writeUInt16LE(3, 16);
    elf.writeUInt16LE(machine, 18);
    elf.writeUInt32LE(1, 20);
    elf.writeBigUInt64LE(0x1100n, 24);
    elf.writeBigUInt64LE(64n, 32);
    elf.writeUInt16LE(64, 52);
    elf.writeUInt16LE(56, 54);
    elf.writeUInt16LE(1, 56);
    elf.writeUInt32LE(1, 64); // PT_LOAD, readable and executable
    elf.writeUInt32LE(5, 68);
    elf.writeBigUInt64LE(0x1000n, 80);
    elf.writeBigUInt64LE(BigInt(elf.length), 96);
    elf.writeBigUInt64LE(BigInt(elf.length), 104);
    return elf;
}
