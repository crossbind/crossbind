// What a playground project may depend on. The compiler image carries every one of these, installed or built, so a
// compile needs no network; the playground's package picker reads the same list. Each was built in the sandbox before
// it went in. `use` is how a project reaches it: an import from main.js, or an #include from its own C++, which spares
// a template library that binds nothing, and a large C header the build would otherwise make a bridge of.

const PORT_VERSION = '2.0.0-beta.88';

// A port's wasm package and the base package it depends on, as scripts/build-image.mjs packs them into the image, each
// checked against the integrity npm published.
const port = (name, summary, [wasmIntegrity, baseIntegrity], use) => ({
    id: `port:${name}`,
    source: 'port',
    name,
    version: PORT_VERSION,
    summary,
    package: `@crossbind/extension-${name}-wasm`,
    extension: `@crossbind/extension-${name}`,
    tarballs: [
        { name: `@crossbind/extension-${name}-wasm`, integrity: wasmIntegrity },
        { name: `@crossbind/extension-${name}`, integrity: baseIntegrity },
    ],
    use,
});

export const PACKAGES = Object.freeze([
    port('expat', 'A streaming XML parser', [
        'sha512-azSAd6zDQdCI8cTvndd1apJUyO35fPpmLg+wriwFOXJXeYAipGNbZ7NfY5SJxb6hzSx0qd8pjWddV+GoExs5sA==',
        'sha512-9PsDNbFhDDxglJEO3VJwS3uLX3tJHrWCmvhOXgWz163pURQtkO7+yzV2wYt+mAJ/ln1F0nlC++ryhksG8eSGEQ==',
    ], { include: '<expat.h>' }),
    port('iconv', 'Character set conversion', [
        'sha512-SnBSpz5fGMjZ60eZ/BEW/DM4cQQztrQ8ELa7SCTV+T/m80YLY3Jr8Psdqj/IgiszR8kEvWmeZ4zDuIjhjxiFLQ==',
        'sha512-hjIP9Oyy55Ym+wD3xhmYTcz33k+h1WNHvRt0k2r5B5PUuEoaIy4swzsgMhjjD33QBnZt+iZKWoj96E5TDyLl9Q==',
    ], { include: '<iconv.h>' }),
    port('jpegturbo', 'JPEG encoding and decoding', [
        'sha512-HYQPOtZLOMvraZnaV62G5kUBSK7WrS1SsWtyWEs/fx56DVRofS8YKDQYTSp/EPRpM3N1WXTCJy78npo34tOqSw==',
        'sha512-sRKYp2IDjpy5eIKCM5CZsmyemmoI7ZrvtE6blt0iGhlyXxkcHBTdxGO7JqeD1YAVe+0xo7kTBOmDu2rcK2o1uA==',
    ], { include: '<turbojpeg.h>' }),
    port('lerc', 'Limited Error Raster Compression', [
        'sha512-doXBDcmeL/uTjk1s6TP7I5esTJUM1J6HAnc4adVxpCvPHvSYCFaGnqbnTOYAGkZlMG6MC8OkgEu430M7cCTgtQ==',
        'sha512-tDKqqMXyCJ1BpdV62oyT/vdf3mwtG8Y3wSU7CXM7NvGtyI48SceljgmICHXUpvNh/g7mpjzRrmBdRiiPpmBylw==',
    ], { include: '<Lerc_c_api.h>' }),
    port('sqlite3', 'The SQL database engine', [
        'sha512-p2ntU+LaFQLzYjfYMGFtJ8hQHd1ZqnA2KMBxUL7/VxGLQJg3TNZhMpu38ixeX22Eg5aY2fxtWXI1kHvNFtZ7ag==',
        'sha512-EzMThWMF6XFPIqBm2WhVxC1L5gjwVPFAFF34Znzh42WM/gOutQew1nYUOmOneZwbgFEAosHMKo51L0B73JWBcg==',
    ], { import: '@crossbind/extension-sqlite3/sqlite3.h', names: ['sqlite3_libversion'] }),
    port('tiff', 'TIFF images', [
        'sha512-K6QENbhwhWRrC40/AalQJhVQ1T2lW3eKvRToY7JCAtIblm8tKdHCcBQBMiH0aybHpfANcRlWC7YS7jW2nSG1Iw==',
        'sha512-et4c7YZAqy2NIddDLXtZXApQznTA8sFw3PiytFPyliDUCyoiNxupUvFd9vUbT9/Ag4EYjge7CmB6kFhajAqrbw==',
    ], { include: '<tiffio.h>' }),
    port('webp', 'WebP image encoding and decoding', [
        'sha512-1MgakkWPq/nfh7uy+LeLm957Mzb0I4/nJfywQKRxJfEJqGGyBJ9Y69yMvYmIdkykihmWklh4KaAkcziLXnikrg==',
        'sha512-BvFleAUaqopbt+fU2bmP49S0jW1WTQyUz+V0ziIIyZ8zdfnk9kYOOhT3pNqkzw8jPiV9kjKy2ESZ5yuqYp13sQ==',
    ], { include: '<webp/encode.h>' }),
    port('zlib', 'Deflate compression', [
        'sha512-MkSNpEhtmXjPR83PiJXx9kty9rV3SXU3cvvHV/GOaTCTDULWr3PzppcLfXN3I9c4A6aXy0T5MLOZwigPi0Fphg==',
        'sha512-7tjedR/36gnrTKZVDtRKIEiLpCemgeQA8Tv69x26aXWeiGHMQgEncOTzxjRbNHKv79mZngQXp8oJ6/xhUmebFQ==',
    ], { include: '<zlib.h>' }),
    port('zstd', 'Fast lossless compression', [
        'sha512-smDcXHeEYvMHxJU5HmxL4eK14W8yImEd6EIRIk3bOCPNIMnEiAgFSVjkQzaidzdg7FUv4pfs76vGCLTJVI49cA==',
        'sha512-ahbQsD6zZzbFN36R/ymm9MambgdHMdYE57WXTHvs2FhCnSDgMlAlgs1bPMcoY4WkEFlZc3eMuxUSTQcuzbjteg==',
    ], { include: '<zstd.h>' }),
    {
        id: 'crate:uuid',
        source: 'crate',
        name: 'uuid',
        version: '1.28.0',
        summary: 'Generate and parse UUIDs',
        spec: { version: '=1.28.0', features: ['v4'] },
        use: { import: 'cargo:uuid', names: ['Uuid'] },
    },
    {
        id: 'crate:semver',
        source: 'crate',
        name: 'semver',
        version: '1.0.28',
        summary: 'Semantic versions and requirements',
        spec: '=1.0.28',
        use: { import: 'cargo:semver', names: ['Version', 'VersionReq'] },
    },
    {
        id: 'crate:regex',
        source: 'crate',
        name: 'regex',
        version: '1.13.1',
        summary: 'Regular expressions',
        spec: '=1.13.1',
        use: { import: 'cargo:regex', names: ['Regex'] },
    },
    {
        id: 'conan:zlib',
        source: 'conan',
        name: 'zlib',
        version: '1.3.2',
        summary: 'Deflate compression',
        use: { import: 'conan:zlib/zlib.h', names: ['zlibVersion'] },
    },
    {
        id: 'conan:cjson',
        source: 'conan',
        name: 'cjson',
        version: '1.7.19',
        summary: 'A JSON parser in C',
        use: { import: 'conan:cjson/cjson/cJSON.h', names: ['cJSON_Version'] },
    },
    {
        id: 'conan:fmt',
        source: 'conan',
        name: 'fmt',
        version: '12.2.0',
        summary: 'Text formatting for C++',
        use: { include: '<fmt/format.h>' },
    },
    {
        id: 'conan:nlohmann_json',
        source: 'conan',
        name: 'nlohmann_json',
        version: '3.12.0',
        summary: 'JSON for modern C++',
        use: { include: '<nlohmann/json.hpp>' },
    },
].map((pkg) => Object.freeze({ ...pkg, use: Object.freeze(pkg.use) })));

const BY_ID = new Map(PACKAGES.map((pkg) => [pkg.id, pkg]));

// TIFF already links the zlib port. This selection rule is separate from the package pins
// that determine the sample binaries. Check both selection orders.
const usesZlibPort = id => id === 'port:zlib' || id === 'port:tiff';
export function conflictingPackage(selected, id) {
    if (id === 'conan:zlib') return selected.find(usesZlibPort);
    if (usesZlibPort(id) && selected.includes('conan:zlib')) return 'conan:zlib';
    return undefined;
}

export function packagesFor(ids) {
    return ids.map((id) => {
        const pkg = BY_ID.get(id);
        if (!pkg) throw new Error(`The playground has no package ${JSON.stringify(id)}.`);
        return pkg;
    });
}

const IDENTIFIER = /^[A-Za-z_$][\w$]*$/;
// A build checks that every prebuilt package it uses is declared by the project.
export function projectManifest(ids) {
    const devDependencies = {};
    for (const pkg of packagesFor(ids)) {
        if (pkg.source !== 'port') continue;
        for (const { name } of pkg.tarballs) devDependencies[name] = pkg.version;
    }
    return JSON.stringify({ name: 'crossbind-playground', private: true, type: 'module', devDependencies });
}

export const bindingOf = (name) => name.replace(/\W/g, '_');
const keyOf = (name) => (IDENTIFIER.test(name) ? name : `'${name}'`);
const quoted = (text) => `'${text.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`;
const literal = (value) => {
    if (typeof value === 'string') return quoted(value);
    if (Array.isArray(value)) return `[${value.map(literal).join(', ')}]`;
    return `{ ${Object.entries(value).map(([key, item]) => `${keyOf(key)}: ${literal(item)}`).join(', ')} }`;
};
// The sources a project's crates and Conan packages come from: each an extension that takes them in its call.
const SOURCES = Object.freeze([
    { source: 'crate', binding: 'cargo', extension: '@crossbind/extension-cargo', value: ({ spec }) => spec },
    { source: 'conan', binding: 'conan', extension: '@crossbind/extension-conan', value: ({ version }) => version },
]);

const CPP = { binding: 'cpp', extension: '@crossbind/extension-cpp' };
const RUST = { binding: 'rust', extension: '@crossbind/extension-rust' };
// A project with Rust sources of its own, by its files' names: its config lists rust, the language they are written in.
export const hasRustSource = (names) => names.some((name) => name.endsWith('.rs'));
// A project with C or C++ headers of its own; it lists cpp, which binds them, as one that uses a port or a Conan
// package does for theirs.
export const hasHeaders = (names) => names.some((name) => /\.(?:h|hpp)$/.test(name));

// The project's crossbind.config.js, written by the compiler and never sent by a visitor: a config is JavaScript the
// build would run. The playground shows it as it is, so it reads like one a person wrote.
export function configSource(ids, names = []) {
    const chosen = packagesFor(ids);
    const bindsHeaders = hasHeaders(names) || chosen.some(({ source }) => source !== 'crate');
    const languages = [...(bindsHeaders ? [CPP] : []), ...(hasRustSource(names) ? [RUST] : [])];
    const ports = chosen.filter(({ source }) => source === 'port');
    const sources = SOURCES.map((source) => ({ ...source, packages: chosen.filter((pkg) => pkg.source === source.source) }))
        .filter(({ packages }) => packages.length > 0);
    const calls = [
        ...languages.map(({ binding }) => [`${binding}(),`]),
        ...ports.map((pkg) => [`${bindingOf(pkg.name)}(),`]),
        ...sources.map(({ binding, packages, value }) => [
            `${binding}({`,
            ...packages.map((pkg) => `    ${keyOf(pkg.name)}: ${literal(value(pkg))},`),
            '}),',
        ]),
    ];
    const imports = [
        ...languages.map(({ binding, extension }) => `import ${binding} from '${extension}';`),
        ...ports.map((pkg) => `import ${bindingOf(pkg.name)} from '${pkg.extension}';`),
        ...sources.map(({ binding, extension }) => `import ${binding} from '${extension}';`),
    ];
    return [
        ...imports,
        ...(imports.length ? [''] : []),
        'export default {',
        "    name: 'playground',",
        "    output: 'browser',",
        "    platforms: ['wasm'],",
        ...(calls.length ? ['    extensions: [', ...calls.flat().map((line) => `        ${line}`), '    ],'] : []),
        '};',
        '',
    ].join('\n');
}
