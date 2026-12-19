export default {
    slug: 'cli/licenses',
    title: 'crossbind licenses',
    label: 'licenses',
    description: 'List the code included in the selected builds, including runtime and toolchain components.',
    lede: 'List the code included in the selected builds, including runtime and toolchain components. Use the project’s platforms and outputs or choose them explicitly.',
    blocks: [
        { type: 'code', file: 'shell', code: 'crossbind licenses -p wasm -o browser --check\ncrossbind licenses --notices --sbom' },
        {
            type: 'entries',
            items: [
                { name: '`-p, --platform`', text: 'Choose the platform to inspect.' },
                { name: '`-o, --output`', text: 'Select an output, such as `node-addon`, `executable` or `app`.' },
                { name: '`--notices [file]`', text: 'Write third-party notices, by default to `THIRD-PARTY-NOTICES.md`.' },
                { name: '`--sbom [file]`', text: 'Write a CycloneDX inventory, by default to `sbom.cdx.json`.' },
                { name: '`--json [file]`', text: 'Write the license rows as JSON.' },
                { name: '`--check`', text: 'Check SPDX identifiers and notices. Build the target first when the check needs compiled files, including Windows and Linux musl executables.' },
                { name: '`--package`', text: 'Write LICENSE, sbom.cdx.json and the package.json license field for a Node-API or WASI command package.' },
            ],
        },
    ],
};
