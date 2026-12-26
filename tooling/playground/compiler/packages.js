// What a playground project may depend on. The compiler image carries every one of these, installed or built, so a
// compile needs no network; the playground's package picker reads the same list. Each was built in the sandbox before
// it went in. `use` is how a project reaches it: an import from main.js, or an #include from its own C++, which spares
// a template library that binds nothing, and a large C header the build would otherwise make a bridge of.

const PORT_VERSION = '2.0.0-beta.93';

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
        'sha512-Uz8oPpzvsmObxTfTscgZCS7arRRBVgC0VZOnng/NdyhykFbQcoyFKi96YQIH49JvVta12edfDB2xm5r8kdkI6A==',
        'sha512-522lvb77AlKeS9LP63WpEHccnydG9SKYTGQla1aN0Zj3C7vslCVQMDHqZy9prf8AvQK5y8msIc1+aPa6h9MZ/A==',
    ], { include: '<expat.h>' }),
    port('iconv', 'Character set conversion', [
        'sha512-0c2D6/dQd2oRSUz/pn9GXyCswGA2LnUnSqeF+1se6Xdifn1AG23fR1rglgPPP86Y7WrAqz++rm3jAyQixltXjw==',
        'sha512-+Urfx325eJlI3CL8Vt9BuVjeUP2Z2qsyag+7OKtGfY+TPCfNW3O3y2kDLsJU2VS5n2ADqEAwffVnJ53KlhdA4A==',
    ], { include: '<iconv.h>' }),
    port('jpegturbo', 'JPEG encoding and decoding', [
        'sha512-ViRclxvL2miJTtAk+uavaLtZEzQrQBqB1Yn0TkI1FuvxNTLxBsfg3aHfVKNOcCIj86/aHlMeiJ327YkHT2Ml/g==',
        'sha512-ojt/gRYEkeuh0p5WDSaBiMdrZ8ngI0TyDeGDQS+SFqD5FNY4QE/sSb6JlXYZSztu7jw3yhfKy4h0mF+Op+L9LA==',
    ], { include: '<turbojpeg.h>' }),
    port('lerc', 'Limited Error Raster Compression', [
        'sha512-UyH1rR5qk1NXz7LEYuV7uUj+RTIztrr9nJ8kxXtvFGVNx+VeehAoPxN7vRkK/NJSpF5uhqlcjQ49SHmdkXvZqQ==',
        'sha512-RUFthvdif0H8DSVptz73GoDuGI+3E3jRk7V4M0mjFsOhQndYMoFT+68p4+wDl1zCTZ7gHDjlwjFufQx5Wi5gNw==',
    ], { include: '<Lerc_c_api.h>' }),
    port('sqlite3', 'The SQL database engine', [
        'sha512-zo/vhYKPluVlujYKh7/qSFQEePkg3jnaoyqnAefcROUqhqSwQJnV9nZlerx4JueRaxdRoCZq+ngcpmdFd+z0XA==',
        'sha512-+WydPouyaDvMsEnnKJNNJHM8smgyUtMs3aQ3o2efJPA+CbeSOWz2TNdHtrcVdYjl4b8MOVsW2whBOOU5kVH0ug==',
    ], { import: '@crossbind/extension-sqlite3/sqlite3.h', names: ['sqlite3_libversion'] }),
    port('tiff', 'TIFF images', [
        'sha512-fz84jmDLgCbjGUqppdbYsVV9pw2xtz06yrVzx7sb343Y/LyhM3vBgcM4iRhRnabQKfF2ZZj4ydiCgzwWg1AjzQ==',
        'sha512-hf5N7YS5NNPfUzePZarSTCm9M0dIV+sQ/wlWQ17Pkliutg0E40ErR9adFTy6z/sBYG8tjJiDOMF3x5O+a2doug==',
    ], { include: '<tiffio.h>' }),
    port('webp', 'WebP image encoding and decoding', [
        'sha512-yroYkaXTy4bkBKlI+T2BuVOhzNEhRO2K8kJ++9vdNzhiKMxa2uKvlnjByfAxTDLISEZsy1USKdt5FOH4WQcgpw==',
        'sha512-sLLEZ5R0Qa9at6Wm9jgUGEWVfWat3ekqB+TeX34QLnin+krBta+9v3lBvq+lg1gzri24WCt81sqSWNoJlSv1tg==',
    ], { include: '<webp/encode.h>' }),
    port('zlib', 'Deflate compression', [
        'sha512-hmbVTefu6iUVonuiamf0Xp7RN6hdGpjAkaVxBMBxtrgaf1At1cxheYvI8IePe7kXMlBiTPhxurO1BBDeIpUiPg==',
        'sha512-uqmfQyjqepuTWaz9/akBv6SH9kjEIIpnc7qQXSUpEF+Pzz7qQDiqPPYcaHLGKHhyLkcgDTainTMplMAQqwarkg==',
    ], { include: '<zlib.h>' }),
    port('zstd', 'Fast lossless compression', [
        'sha512-QEtHeLLetDHMX+UkYR5rX+7Cyx/rh9JNtL+Wo2k5zk2JJ3+wQA7a/4AW6g+J7uskEbZaAJQf7YLLPiuBxuwuQQ==',
        'sha512-XXyrByg3pmTNxX7i4ckGo3ggrXO6XEPP52T3S8rnHQLtogZnickGr131OeyBkI68Q+lhzYoxzccm/6W3Tar8Cg==',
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
