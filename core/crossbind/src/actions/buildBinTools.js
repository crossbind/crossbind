import fs from 'node:fs';
import path from 'node:path';
import state from '../state/index.js';
import run from './run.js';
import { getBuildTargets } from './target.js';
import {
    validateBinConfig, renderBinJson, renderBinNpmignore, renderDispatcher,
    renderBinCommands, renderCommandStub, multitoolWorkRoot,
} from '../utils/binTools.js';
import buildProvenance from '../utils/provenance.js';
import collectLicenseRows from './licenses.js';
import writeIfChanged from '../kit/writeIfChanged.js';
import {
    deriveLicenseExpression, formatCycloneDxSbom, formatNoticeSections, formatNoticesMarkdown,
} from '../utils/licenseReport.js';
import { nodePackageMeta } from '../utils/packageLicense.js';
import { lgplRows, relinkSection } from '../utils/relinking.js';

// -bin engine (contract C): after a recipe build, derive everything from bin.tools -
// crossbind-bin.json for runtime launchers, .npmignore for publishing, and (when the map
// declares multicall-entry tools) one multitool binary that carries every tool.

const capitalize = (value) => value.charAt(0).toUpperCase() + value.slice(1);

// flags.make/link.txt carry the paths of the environment that ran cmake; translate
// between docker (/tmp/crossbind/live) and host when the current mode differs.
function translatePaths(text) {
    const dockerBase = '/tmp/crossbind/live';
    return text
        .replaceAll(`${dockerBase}/`, `${state.config.paths.base}/`)
        .replaceAll(dockerBase, state.config.paths.base);
}

function buildMulticall(target, bin) {
    const { binaries } = validateBinConfig(bin);
    const hostTool = binaries[0];
    const { linkTarget, sourcesDir } = bin.multicall;
    const platformPrefix = `Source-${capitalize(target.buildType)}`;
    const appsBuild = `${state.config.paths.build}/${platformPrefix}/${target.path}/${sourcesDir}`;
    const appsSrc = `${state.config.paths.build}/source/${sourcesDir}`;
    const binDir = `${state.config.paths.output}/prebuilt/${target.path}/bin`;
    const output = `${binDir}/${hostTool}`;

    const linkTxtFile = `${appsBuild}/CMakeFiles/${linkTarget}.dir/link.txt`;
    const recipeFile = `${state.config.paths.project}/crossbind.build.js`;
    // Up to date only when the multitool is newer than its inputs AND the dir is already
    // pruned - a fresh upstream install leaves the separate per-tool binaries behind.
    const strays = fs.readdirSync(binDir).filter((file) => !file.endsWith('-config') && file !== hostTool);
    if (fs.existsSync(output) && strays.length === 0) {
        const outTime = fs.statSync(output).mtimeMs;
        const inputTime = Math.max(
            fs.statSync(linkTxtFile).mtimeMs,
            fs.existsSync(recipeFile) ? fs.statSync(recipeFile).mtimeMs : 0,
        );
        if (outTime >= inputTime) return false;
    }

    // flags.make is shell-quoted; replicate the shell: \" stays a literal quote, bare " pairs vanish.
    const unquote = (token) => token.replaceAll('\\"', '\0').replaceAll('"', '').replaceAll('\0', '"');
    const flagsOf = (tool) => {
        const targetDir = tool === hostTool ? linkTarget : tool;
        const flagsMake = translatePaths(fs.readFileSync(`${appsBuild}/CMakeFiles/${targetDir}.dir/flags.make`, 'utf8'));
        const flagOf = (key) => flagsMake.match(new RegExp(`^${key} = (.*)$`, 'm'))?.[1] ?? '';
        return ['CXX_DEFINES', 'CXX_INCLUDES', 'CXX_FLAGS'].flatMap((key) => flagOf(key).split(' ').filter(Boolean).map(unquote));
    };
    const sourceOf = (tool) => {
        for (const candidate of [`${appsSrc}/${tool}_bin.cpp`, `${appsSrc}/${tool}.cpp`]) {
            if (fs.existsSync(candidate)) return candidate;
        }
        throw new Error(`crossbind: no source for bin tool '${tool}' under ${appsSrc}`);
    };

    // Multi-source tools (proj's geod/cct) keep their cmake-built helper objects;
    // only the object that defines main() is recompiled under the renamed symbol.
    const helperObjectsOf = (tool, mainSource) => {
        const dir = `${appsBuild}/CMakeFiles/${tool === hostTool ? linkTarget : tool}.dir`;
        const mainBase = `${path.basename(mainSource)}.`;
        const found = [];
        const walk = (current) => {
            for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
                const full = `${current}/${entry.name}`;
                if (entry.isDirectory()) walk(full);
                else if (/\.(?:o|obj)$/.test(entry.name) && !entry.name.startsWith(mainBase)) found.push(full);
            }
        };
        walk(dir);
        return found;
    };

    const work = fs.mkdtempSync(path.join(multitoolWorkRoot(state.config.paths.build, platformPrefix, target.path), 'crossbind-multitool-'));
    try {
        const objects = [];
        const tools = [hostTool, ...validateBinConfig(bin).multicall];
        for (const tool of tools) {
            const mainSource = sourceOf(tool);
            const object = `${work}/${tool}.o`;
            run(null, ['wasi-clang++', ...flagsOf(tool), `-Dmain=${tool}_multicall_main`, '-c', mainSource, '-o', object], platformPrefix, target, { console: true });
            objects.push(object, ...helperObjectsOf(tool, mainSource));
        }
        const dispatcherSrc = `${work}/crossbind-dispatcher.cpp`;
        fs.writeFileSync(dispatcherSrc, renderDispatcher(bin));
        const dispatcherObj = `${work}/crossbind-dispatcher.o`;
        run(null, ['wasi-clang++', ...flagsOf(hostTool), '-c', dispatcherSrc, '-o', dispatcherObj], platformPrefix, target, { console: true });

        // Reuse the cmake link line of the host tool; only objects and output change.
        const linkTxt = translatePaths(fs.readFileSync(linkTxtFile, 'utf8')).trim();
        const objectTokens = new RegExp(`CMakeFiles/${linkTarget}\\.dir/\\S+\\.(?:obj|o)\\b`, 'g');
        if (!linkTxt.match(objectTokens)) throw new Error(`crossbind: could not locate the object token in ${linkTxtFile}`);
        const multitool = `${work}/${hostTool}`;
        let replaced = false;
        const linkCmd = linkTxt
            .replace(objectTokens, () => {
                if (replaced) return '';
                replaced = true;
                return [dispatcherObj, ...objects].join(' ');
            })
            .replace(/(^|\s)-o\s+\S+/, ` -o ${multitool}`)
            + (bin.multicall.linkFlags ? ` ${bin.multicall.linkFlags.join(' ')}` : '');
        run(null, ['sh', '-c', `cd ${appsBuild} && ${linkCmd}`], platformPrefix, target, { console: true });
        if (!fs.existsSync(multitool)) throw new Error(`crossbind: multitool link produced no output at ${multitool}`);

        for (const file of fs.readdirSync(binDir)) {
            if (!file.endsWith('-config') && file !== hostTool) fs.rmSync(`${binDir}/${file}`);
        }
        fs.copyFileSync(multitool, output);
        fs.chmodSync(output, 0o755);
    } finally {
        fs.rmSync(work, { recursive: true, force: true });
    }
    return true;
}

// Per-tool npm commands: 3-line `bin/<tool>-wasi.mjs` shims over one copied runner, plus the
// package.json "bin" field - all derived from the map (opt-out: `bin.commands: false`).
function writeCommandStubs(bin) {
    const commands = renderBinCommands(bin);
    const binDir = `${state.config.paths.project}/bin`;
    if (Object.keys(commands).length > 0) {
        fs.mkdirSync(binDir, { recursive: true });
        for (const [command, file] of Object.entries(commands)) {
            const stubFile = `${state.config.paths.project}/${file}`;
            fs.writeFileSync(stubFile, renderCommandStub(command.slice(0, -'-wasi'.length)));
            fs.chmodSync(stubFile, 0o755);
        }
    }
    if (fs.existsSync(binDir)) {
        const keep = new Set(Object.values(commands).map((file) => path.basename(file)));
        for (const file of fs.readdirSync(binDir)) {
            if ((file.endsWith('-wasi.mjs') || file === 'crossbind-run.mjs') && !keep.has(file)) fs.rmSync(`${binDir}/${file}`);
        }
        if (fs.readdirSync(binDir).length === 0) fs.rmdirSync(binDir);
    }
    const manifestFile = `${state.config.paths.project}/package.json`;
    const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));
    const next = { ...manifest };
    if (Object.keys(commands).length > 0) next.bin = commands;
    else delete next.bin;
    if (JSON.stringify(next.bin ?? null) !== JSON.stringify(manifest.bin ?? null)) {
        fs.writeFileSync(manifestFile, `${JSON.stringify(next, null, 4)}\n`);
    }
}

// Derived manifest fields (contract K4): provenance plus the license expression -
// a -bin artifact statically links every component, so its npm license field is
// the AND of all effective component licenses. One write, only when changed.
export async function writeDerivedManifest(target, inventory) {
    const manifestFile = `${state.config.paths.project}/package.json`;
    const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));
    const rows = inventory ?? await collectLicenseRows(target.platform);
    const license = deriveLicenseExpression(rows);
    const next = {
        ...manifest,
        license,
        crossbind: { ...manifest.crossbind, provenance: buildProvenance(target) },
    };
    if (next.license !== manifest.license || JSON.stringify(next.crossbind) !== JSON.stringify(manifest.crossbind)) {
        fs.writeFileSync(manifestFile, `${JSON.stringify(next, null, 4)}\n`);
    }
    const meta = { ...nodePackageMeta(state.config), artifact: 'command' };
    writeIfChanged(`${state.config.paths.project}/LICENSE`, renderBinLicense(manifest.name, license, next.crossbind.provenance.sbom, rows, meta));
    // The inventory and the notices the LICENSE points to, from its rows: `crossbind licenses` without the platform
    // would leave out what the platform links in, such as wasi-libc.
    const sbom = `${state.config.paths.project}/${next.crossbind.provenance.sbom}`;
    fs.mkdirSync(path.dirname(sbom), { recursive: true });
    writeIfChanged(sbom, formatCycloneDxSbom(rows, { name: manifest.name, version: manifest.version }));
    writeIfChanged(`${path.dirname(sbom)}/THIRD-PARTY-LICENSES.md`, formatNoticesMarkdown(rows, meta));
}

// The root LICENSE of a -bin package is derived too: an aggregate cover stating the
// effective expression, followed by EVERY component's license section with its full
// text - the same rows the NOTICE/SBOM are built from, so the four artifacts can
// never tell different stories. A binary that links an LGPL library adds how to
// build it again with a modified one.
function renderBinLicense(name, license, sbom, rows, meta) {
    const relinked = meta.repository ? lgplRows(rows) : [];
    const lines = [
        `${name} ships statically linked binaries aggregating multiple`,
        'third-party components. The full license text of every component follows',
        'below.',
        '',
        'Effective license expression (also package.json "license"):',
        '',
        `    ${license}`,
        '',
        'The machine-readable component inventory ships inside this package:',
        `${sbom} (and the same sections as this`,
        'file in THIRD-PARTY-LICENSES.md next to it). The reproducible build recipe',
        'is recorded in package.json "crossbind.provenance".',
        '',
        'GENERATED by crossbind (contract K4) - do not edit. This file states facts and',
        'is not legal advice; the compliance assessment is yours.',
        '',
        '-'.repeat(70),
        '',
        ...(relinked.length ? [relinkSection({ ...meta, rows: relinked }), '', '-'.repeat(70), ''] : []),
        formatNoticeSections(rows).join('\n\n'),
        '',
    ];
    return lines.join('\n');
}

export default async function buildBinTools(targetParams) {
    const bin = state.config.build.bin;
    if (!bin) return;
    validateBinConfig(bin);

    fs.writeFileSync(`${state.config.paths.project}/.npmignore`, renderBinNpmignore(bin));
    writeCommandStubs(bin);

    // The runtime environments of a target path share its one prebuilt.
    const targets = new Map(getBuildTargets(targetParams).map((target) => [target.path, target]));
    for (const target of targets.values()) {
        const hostDir = `${state.config.paths.output}/prebuilt/${target.path}`;
        if (!fs.existsSync(hostDir)) continue;
        fs.writeFileSync(`${hostDir}/crossbind-bin.json`, renderBinJson(bin));
        if (target.platform === 'wasi') await writeDerivedManifest(target);
        if (bin.multicall && validateBinConfig(bin).multicall.length > 0 && target.platform === 'wasi') {
            const linked = buildMulticall(target, bin);
            console.log(`crossbind: bin map -> ${target.path} (${linked ? 'multitool relinked' : 'multitool up to date'})`);
        }
    }
}
