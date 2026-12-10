import base, { wasiLoadExtensionReplaceList } from '@crossbind/extension-sqlite3/build.mjs';

export default {
    ...base,
    // Bin package: keep the shell - drop the family gate pin.
    sourceReplaceList: (target) => (target.platform === 'wasi' ? wasiLoadExtensionReplaceList : []),
    // The shell needs signal/getpid/clock beyond the core, and dlopen for .load: its link takes LDFLAGS but not
    // the LIBS that carry crossbind's runtime stubs, so link the wasi emulation libs and wasi-libc's libdl.
    getExtraLibs: (target) => (target.platform === 'wasi'
        ? ['-lwasi-emulated-signal', '-lwasi-emulated-getpid', '-lwasi-emulated-process-clocks', '-ldl']
        : (base.getExtraLibs ? base.getExtraLibs(target) : [])),
    bin: { tools: { sqlite3: { kind: 'binary', publish: true } } },
};
