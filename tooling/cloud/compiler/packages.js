// What a playground project may depend on. The compiler image carries every one of these, installed or built, so a
// compile needs no network; the playground's package picker reads the same list. Each was built in the sandbox before
// it went in. `use` is how a project reaches it: an import from main.js, or an #include from its own C++, which spares
// a template library that binds nothing, and a large C header the build would otherwise make a bridge of.

const PORT_VERSION = '2.0.0-beta.87';

// A port's wasm package and the base package it depends on, as scripts/build-image.mjs packs them into the image, each
// checked against the integrity npm published.
const port = (name, summary, [wasmIntegrity, baseIntegrity], use) => ({
    id: `port:${name}`,
    source: 'port',
    name,
    version: PORT_VERSION,
    summary,
    package: `@crossbind/port-${name}-wasm`,
    extension: `@crossbind/port-${name}/crossbind.extension.js`,
    tarballs: [
        { name: `@crossbind/port-${name}-wasm`, integrity: wasmIntegrity },
        { name: `@crossbind/port-${name}`, integrity: baseIntegrity },
    ],
    use,
});

export const PACKAGES = Object.freeze([
    port('expat', 'A streaming XML parser', [
        'sha512-50FSGWwC3MyZEFK/FHZFhPjVPfIYGiIFOzOGJjx4ey1nPbHxtOAJghYAquON9whG3Gbk0kmSzwafXZCeXzMA5g==',
        'sha512-Dbx0BQUWeQFdUit7CAOg7WEAGs741UudOFmZC+PcqjdHLkqyUwxZpWvjzheowp056hZENJE0LvDIU9WFp4lhuQ==',
    ], { include: '<expat.h>' }),
    port('iconv', 'Character set conversion', [
        'sha512-8kLfI9xBvMtnfoKiMq7ITy6QAJyXe3mFU85V7dfq/nCICGVC0EsqOFRjAFHEgLnfJnRrLl37IZqJasIdDRNULA==',
        'sha512-vRCxaolQWwoL5cmWpbWar1fKGSv+bFB1Qkpsd+SWdvDAkZJ0D8+Qa2ypRW7X3U9TcYlmtu21Lpne2TmW3rFSUQ==',
    ], { include: '<iconv.h>' }),
    port('jpegturbo', 'JPEG encoding and decoding', [
        'sha512-puPPRkn/UrDk5/QWKYgTObRgoiKEaM7xBiC6q7JOTgW6kCepQIHjqUZ+BwZWpHGu80u9n/pR0xLRlXWWXJtZwg==',
        'sha512-iF0MY4sNJdY3y12BFKmMgOR++gefOAH/9lXFmA0OwRbwz1msd+aT9XTMFavi9IWYkT+kdPZ4kS87D4ZzO1q2+A==',
    ], { include: '<turbojpeg.h>' }),
    port('lerc', 'Limited Error Raster Compression', [
        'sha512-WWHkeCkozhfywt/jQx87zDC930+9gGghUN3NhHB5F9/C7WwvabSH8gFT9FieNpogG7L7fCXvpvecmvzsU0z1Yg==',
        'sha512-pmBufU6bvBFJqowBaBL48ieyRqqDwkMxzSpT/JkwohYP5EyxjzPzadrpi1qM+TVPx56iFH09eh0KQNFJWG6OUQ==',
    ], { include: '<Lerc_c_api.h>' }),
    port('sqlite3', 'The SQL database engine', [
        'sha512-qlNw5/2TKSm4Gg/Cldn1DIEaNH4yRceqgK/EeSUbGnCPc0Q2xsae/N9q/+q015RZLwoVs/NOfnSU4UsODhPNpw==',
        'sha512-f8uN1Dp0NOP96dkEyTETyBAS54rvJpWlaVFnccdE5PRQAuMZlJej9hfyIYo7U2rQd1MYjbrnvDegIf8ts6MEag==',
    ], { import: '@crossbind/port-sqlite3/sqlite3.h', names: ['sqlite3_libversion'] }),
    port('tiff', 'TIFF images', [
        'sha512-UyuhO/BzEPLlqa1e01S2QnBJLAH1z78Mv6n15OeQrkMRkhPhfh22T9cMnLdr7q9Vgfq4DKanGI0aAc7oNRA2cQ==',
        'sha512-vMlaNAmZwxfSG5Vb6+sG5puh9nIFQP7X95Sx6FqcZifJN0JMvxrDfayKFaGLAF7duo5LtaoL2lD94oMI/2EMcA==',
    ], { include: '<tiffio.h>' }),
    port('webp', 'WebP image encoding and decoding', [
        'sha512-seEisVSGqP9yYClsShQIE7aOJjv7tYfBSnppJsG3gcjMdnTLzi5Nr1XewWIG/2ilTtuN6uk4jxYB7cH0VE+Eew==',
        'sha512-K3yASU1jmwc8CPInq18Nm9MrNaT2O0MFdG+P1GTzw/O8p/LSw5G9Hbn5qdsRFPk1yR3HERwSXCdUqPghJm3WtQ==',
    ], { include: '<webp/encode.h>' }),
    port('zlib', 'Deflate compression', [
        'sha512-J9kHFKqaJPhLP4fOG9Hi9oxiJlSfPDB05YWP74tK4Wkhkdkj+75Q50yAKYRpyVB7jEjhl1eJSyvdbCGAkIP/lA==',
        'sha512-arMP/bvbHq8sSxGpMP2AAB2Wg61AgfxMHZGdIIY+0pqXze6AcgfLSm3paC1zCIstIShz90Fk/T4f6ELMOLeM4A==',
    ], { include: '<zlib.h>' }),
    port('zstd', 'Fast lossless compression', [
        'sha512-/hQWJG5R6pcRXlcuXQOgKckeTtwnsBS/I8+KuoOfCB/PV3XPd4/RthF3PN4EPtFKry7FOI5U+FrFZ+8qBDRqxw==',
        'sha512-gwWARTiTi+Fs4jlE4kePTl5HGtTz9tfA29MokFRdr7PYyivPfqTgQ5KHJTxdwFsRIauPpKJSS4DslYlDU5YslQ==',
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

export function packagesFor(ids) {
    return ids.map((id) => {
        const pkg = BY_ID.get(id);
        if (!pkg) throw new Error(`The playground has no package ${JSON.stringify(id)}.`);
        return pkg;
    });
}

const IDENTIFIER = /^[A-Za-z_$][\w$]*$/;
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
    { source: 'crate', binding: 'cargo', extension: '@crossbind/extension-cargo/crossbind.extension.js', value: ({ spec }) => spec },
    { source: 'conan', binding: 'conan', extension: '@crossbind/extension-conan/crossbind.extension.js', value: ({ version }) => version },
]);

const CPP = { binding: 'cpp', extension: '@crossbind/extension-cpp/crossbind.extension.js' };
const RUST = { binding: 'rust', extension: '@crossbind/extension-rust/crossbind.extension.js' };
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
        "    general: { name: 'playground' },",
        ...(calls.length ? ['    extensions: [', ...calls.flat().map((line) => `        ${line}`), '    ],'] : []),
        '    paths: { config: import.meta.url },',
        '};',
        '',
    ].join('\n');
}
