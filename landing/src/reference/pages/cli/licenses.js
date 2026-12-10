export default {
    slug: 'cli/licenses',
    title: 'crossbind licenses',
    label: 'licenses',
    description: 'Lists the licenses of the native dependencies, and writes notices and an SBOM.',
    lede: '`crossbind licenses` lists the native code a build bundles, with its license, and writes the notices and SBOM files a release ships.',
    blocks: [
        {
            type: 'code',
            file: 'shell',
            code: `crossbind licenses
crossbind licenses --check
crossbind licenses --notices --sbom`,
        },
        {
            type: 'p',
            text: 'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.',
        },
        {
            type: 'entries',
            items: [
                {
                    name: '`--notices [file]`',
                    text: 'Writes a third-party notices file in Markdown.',
                    default: '`THIRD-PARTY-NOTICES.md`',
                },
                {
                    name: '`--sbom [file]`',
                    text: 'Writes a CycloneDX SBOM.',
                    default: '`sbom.cdx.json`, or the path in the package\'s `crossbind.provenance.sbom`',
                },
                {
                    name: '`--json [file]`',
                    text: 'Writes the list with each license text.',
                    default: '`licenses.json`',
                },
                {
                    name: '`--check`',
                    text: 'Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime\'s license asks for.',
                },
                {
                    name: '`--platform <platform>`',
                    text: 'Adds what that platform\'s binary links statically beyond the package graph: vendored copies and the toolchain runtime.',
                },
                {
                    name: '`-e, --runtime-env node`',
                    text: 'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.',
                },
                {
                    name: '`-e, --runtime-env app`',
                    text: 'Adds what an app carries beside its packages: crossbind\'s runtime, Hermes, JSI\'s `jsi.cpp` and webview/webview, for the app `--platform` names.',
                },
                {
                    name: '`-e, --runtime-env native`',
                    text: 'Adds musl\'s libc, which a static musl executable links.',
                },
                {
                    name: '`--package`',
                    text: 'With `-e node`: writes a Node-API package\'s `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.',
                },
            ],
        },
    ],
};
