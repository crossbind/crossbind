import {
    AllSymbols, ConfOps, Counter, initNative, uuid_Uuid as Uuid, uuid_Variant as Variant, uuid_Version as UuidVersion,
    semver_Version as Version, semver_VersionReq as VersionReq,
    argon2_rust__params_Params as Params, argon2_rust__params_Memory as Memory,
} from 'fixture/node/napi';

const module = await initNative();
if (AllSymbols !== module || module.ConfOps !== ConfOps || module.Counter !== Counter) throw new Error('Missing live native exports');
const value: number = ConfOps.checkedSqrt(1764);
const label: string = ConfOps.echo('İşlem ✓');
const counter: Counter = new module.Counter(39);
try {
    const result: number = counter.add(3);
    if (value !== 42 || label !== 'İşlem ✓' || result !== value || counter.total() !== value) throw new Error('Incorrect native result');
} finally {
    counter.delete();
}
const version: Version = Version.parse('1.4.0');
const range: VersionReq = module.semver_VersionReq.parse('^1.2');
const uuid = Uuid.nil();
// Params is re-exported at the crate root. Its return type only exists
// in the second import of the params module.
const params = new Params();
const memory: Memory = params.memory();
try {
    const matches: boolean = range.matches(version);
    const kib: bigint = memory.asKib();
    const id: number[] | null = uuid.getNodeId();
    if (uuid.getVariant() !== Variant.NCS || UuidVersion.Nil === UuidVersion.Random) throw new Error('Incorrect UUID enum bindings');
    if (!matches || version.major !== 1n || kib !== BigInt(params.memoryKib()) || id !== null) throw new Error('Incorrect Cargo result');
} finally {
    uuid.delete();
    memory.delete();
    params.delete();
    range.delete();
    version.delete();
}
console.log('native', value);
