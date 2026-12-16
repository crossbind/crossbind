#!/usr/bin/env node

import { pagesFor } from './page/build.js';
import { runToEnd, running } from './page/session.js';
import { withAppBuild } from './utils/appBuild.js';
import addPublishing, { buildProject } from './publish/commands.js';
import { assemble } from './publish/distribution.js';
import loadConfig, { projectOf } from './state/loadConfig.js';
import { buildOutput, assembleOutputs } from './build/output.js';
import fs from 'node:fs';
import addCommands from './run/extensionCommands.js';
import addRunnerCommands from './run/commands.js';
import { Option } from 'commander';

import state, { useConfig } from './state/index.js';
import { buildGroups, licenseGroups, linePlatforms, prepare, splitNames } from './config/commands.js';
import { addSystemCommands, createProgram, handleFatal } from './program.js';
import { loadAppHost, noHost } from './utils/appProject.js';
import addExtension from './actions/addExtension.js';
import { writeDerivedManifest } from './actions/buildBinTools.js';
import buildExternal from './actions/buildExternal.js';
import buildLib from './actions/buildLib.js';
import buildDependencies from './actions/buildDependencies.js';

import logger, { manageInterrupts } from './utils/logger.js';
import { languages } from './utils/languages.js';
import { cleanDepsCache } from './utils/dependencyRebuild.js';
import collectLicenseRows, { missingNotices, missingTexts } from './actions/licenses.js';
import { publicPlatform } from './config/targets.js';
import { mergeLicenseRows, formatNoticesMarkdown, formatCycloneDxSbom, validateSpdx } from './utils/licenseReport.js';
import { SBOM_FILE, nodePackageMeta, shippedRows, writeNodePackageLicense } from './utils/packageLicense.js';
import { identityNames } from './utils/overrideDependency.js';

const project = projectOf(state.config);
const buildTypes = [...new Set(state.targets.map(target => target.buildType))];

process.on('uncaughtException', handleFatal);
process.on('unhandledRejection', handleFatal);

if (!project && process.argv[2] !== 'app') throw new Error('crossbind: this project uses the old config format. Update crossbind.config.js.');

const program = createProgram();
const argv = [...process.argv];
const split = argv.indexOf('--');
const words = split > 2 && !['licenses', 'add', 'clean-deps', 'config', 'key', 'release', 'store'].includes(argv[2])
    ? argv.splice(split).slice(1) : [];

program.command('build')
    .description('compile the project that was set up using crossbind')
    .addOption(new Option('-p, --platform <platform>', 'target platform (host: the one of this machine)').argParser(splitNames))
    .addOption(new Option('-a, --arch <arch>', 'target architecture').argParser(splitNames))
    .addOption(new Option('-t, --threading <threading>', 'threading where there is a choice (st, mt)').argParser(splitNames))
    .addOption(new Option('-b, --build-type <buildType>', 'target build type').argParser(createListParser(buildTypes)))
    .addOption(new Option('-o, --output <output>', 'what to build, such as browser,node or executable (set the folder with outDir)').argParser(splitNames))
    .option('--rebuild-deps [list]', 'rebuild dependencies from source instead of using prebuilt (all, or a comma-separated list of names)')
    .option('--bind-imports', "also bind what the app's JavaScript imports into browser binaries (node binaries always do), for a page that resolves those imports itself")
    .action(async (options) => {
        const { rebuildDeps, bindImports, ...rest } = options;
        const jobs = await prepare(state.config, rest, { building: true });
        await buildProject(jobs, driver(rebuildDeps, bindImports));
    });

// The path a package publishes its SBOM at, as recorded for the publish gate. Absent for ordinary
// projects, which keep the plain default.
function declaredSbomPath(projectDir) {
    try {
        const manifest = JSON.parse(fs.readFileSync(`${projectDir}/package.json`, 'utf8'));
        return manifest.crossbind?.provenance?.sbom ?? null;
    } catch {
        return null;
    }
}

const commandApp = project && state.config.extensions.some(item => item.commands?.dev && item.host) ? null : program.command('app').description('build the project as an app, or open it on the dev server');
// crossbind app's commands are the host's, which crossbind.config.js lists: crossbind app alone loads them, so that a host
// that cannot be read stops no other command.
if (commandApp && process.argv[2] === 'app') {
    const host = await loadAppHost(state.config.extensions);
    if (host) host.commands(commandApp);
    else {
        commandApp.allowUnknownOption().allowExcessArguments().action(() => {
            throw noHost('crossbind app builds an app');
        });
    }
}

program.command('add')
    .description("install an extension's package with the project's package manager and list it in crossbind.config.js's extensions, with a library's packages for the project's platforms")
    .argument('<package>', "the package as a package manager takes it: its name, name@version or a path to it")
    .addOption(new Option('-p, --platform <platform>', "the platforms to install a library's packages for (without it, those the project builds)").argParser(splitNames))
    .action(async (spec, { platform }) => {
        await addExtension(spec, { config: state.config, platforms: linePlatforms(platform) });
    });

program.command('licenses')
    .description('list bundled native dependencies with SPDX license, versions and source URL')
    .option('--notices [file]', 'write a THIRD-PARTY-NOTICES markdown file (default: THIRD-PARTY-NOTICES.md)')
    .option('--sbom [file]', 'write a CycloneDX SBOM json file (default: sbom.cdx.json)')
    .option('--check', 'check SPDX licenses and required notices for the selected outputs')
    .addOption(new Option('-p, --platform <platform>', "include this platform's toolchain and vendored dependencies").argParser(splitNames))
    .addOption(new Option('-o, --output <output>', 'list what the selected outputs carry').argParser(splitNames))
    .option('--json [file]', 'write the rows, license texts included, as JSON (default: licenses.json)')
    .option('--package', `write this WASI command or Node-API package's LICENSE, sbom.cdx.json and package.json license field (with -o node-addon)`)
    .action(async (options) => {
        const groups = await licenseGroups(state.config, options);
        const commands = state.config.library?.programs && groups.length === 1 && groups[0].runtimeEnv === 'wasi';
        if (options.package && !commands && groups.some(group => group.runtimeEnv !== 'node')) {
            throw new Error(`crossbind licenses --package writes the license files of a Node-API package; pass -o node-addon.`);
        }
        const collected = [];
        const unnoticed = [];
        for (const { config, platform, runtimeEnv } of groups) {
            if (state.config !== config) useConfig(config);
            const rows = await collectLicenseRows(platform || null, { runtimeEnv: runtimeEnv || null });
            if (options.check) unnoticed.push(...missingNotices(rows, { platform, runtimeEnv }));
            collected.push({ platform: publicPlatform(platform), rows });
        }
        const rows = mergeLicenseRows(collected);
        rows.forEach((row) => {
            const scope = row.platforms ? ` [${row.platforms.join(', ')}]` : '';
            console.log(`${row.isCopyleft ? '! ' : '  '}${(row.name || '').padEnd(14)} ${String(row.license || '(missing)').padEnd(48)} native ${String(row.nativeVersion || '-').padEnd(10)} ${row.sourceUrl || ''}${scope}`);
        });
        const copyleftRows = rows.filter((row) => row.isCopyleft);
        if (copyleftRows.length > 0) {
            console.log(`\n! ${copyleftRows.length} copyleft-licensed ${copyleftRows.length === 1 ? 'dependency' : 'dependencies'} (${copyleftRows.map((row) => row.name).join(', ')}) — see https://crossbind.dev/guide/licenses/#lgpl`);
        }
        if (options.notices) {
            const file = typeof options.notices === 'string' ? options.notices : `${state.config.paths.project}/THIRD-PARTY-NOTICES.md`;
            fs.writeFileSync(file, formatNoticesMarkdown(rows, nodePackageMeta(state.config)));
            logger.info(`crossbind: wrote ${file}`);
        }
        if (options.sbom) {
            // Without a path, write where the package says its SBOM lives. A -bin package declares
            // that in crossbind.provenance.sbom and the publish gate checks exactly that path, so
            // taking it from there is what keeps `--sbom` from needing the path spelled out again
            // in every package - and from disagreeing with the gate when one of them is edited.
            const file = typeof options.sbom === 'string'
                ? options.sbom
                : `${state.config.paths.project}/${declaredSbomPath(state.config.paths.project) ?? 'sbom.cdx.json'}`;
            const target = { name: state.config.package?.name, version: state.config.package?.version };
            fs.writeFileSync(file, formatCycloneDxSbom(rows, target));
            logger.info(`crossbind: wrote ${file}`);
        }
        if (options.json) {
            const file = typeof options.json === 'string' ? options.json : `${state.config.paths.project}/licenses.json`;
            fs.writeFileSync(file, `${JSON.stringify(rows, null, 2)}\n`);
            logger.info(`crossbind: wrote ${file}`);
        }
        if (options.package && commands) {
            const target = state.targets.find(t => t.runtimeEnv === 'wasi' && t.buildType === 'release');
            await writeDerivedManifest(target, rows);
        } else if (options.package) {
            const meta = nodePackageMeta(state.config);
            const expression = writeNodePackageLicense(state.config.paths.project, { ...meta, rows: shippedRows(rows, meta) });
            logger.info(`crossbind: wrote LICENSE and ${SBOM_FILE} (${expression})`);
        }
        if (options.check) {
            const invalid = rows
                .map((row) => ({ row, result: validateSpdx(row.license) }))
                .filter(({ result }) => !result.isValid);
            invalid.forEach(({ row, result }) => console.error(`x ${row.name} (${row.npmName}): ${result.error}`));
            unnoticed.push(...missingTexts(rows));
            unnoticed.forEach((problem) => console.error(problem));
            if (invalid.length > 0 || unnoticed.length > 0) process.exit(1);
            console.log('✓ all license fields are valid SPDX');
        }
    });

program.command('clean-deps')
    .description('remove the source-rebuilt dependency cache (all, or only the named dependencies)')
    .argument('[names...]', 'dependency names (general name, package name, alias or extension name)')
    .action((names) => {
        const dirNames = names.length === 0 ? undefined : names.map((given) => {
            const match = state.config.allDependencies.find((d) => identityNames(d).includes(given));
            return match ? match.general.name : given;
        });
        const removed = cleanDepsCache(state.config.paths.cache, dirNames);
        if (removed.length === 0) {
            logger.info('crossbind: no rebuilt dependency cache to remove.');
        } else {
            logger.info(`crossbind: removed rebuilt cache for: ${removed.join(', ')}.`);
        }
    });

addRunnerCommands(program, state.config);
addSystemCommands(program);
if (project) {
    addPublishing(program, state.config, driver());
    addCommands(program, state.config, driver());
}

function driver(rebuildDeps, bindImports) {
    const pages = pagesFor(words);
    return {
        words,
        use(config) { if (state.config !== config) useConfig(config); },
        project: projectOf,
        async reload(config, platform = projectOf(config).platform) {
            const fresh = await loadConfig(config.paths.project, undefined, { isFresh: true, platform });
            useConfig(fresh);
            return fresh;
        },
        async compile(jobs, plans, system, dev = false) {
            if (!dev) await pages(plans);
            running();
            await compile(jobs, plans, system, rebuildDeps, bindImports);
        },
    };
}

async function compile(jobs, plans, system, rebuildDeps, bindImports) {
    const products = plans.filter(plan => plan.output.product || plan.output.page);
    const ordinary = jobs.filter(job => !products.some(plan => plan.jobs.includes(job)));
    const pending = new Map();
    const objects = new Map();
    for (const { config, params, binaries } of buildGroups(ordinary)) {
        if (state.config !== config) useConfig(config);
        const targets = { ...params, runtimeEnv: binaries.length ? binaries : [...new Set(state.targets.map(target => target.runtimeEnv))] };
        if (config.build.withBuildConfig) {
            await buildDependencies({ targetParams: targets, rebuildOption: rebuildDeps });
            await buildExternal(targets);
            if (binaries.length && config.library?.programs) await buildOutput(pending, targets, { programsOnly: true });
        } else if (!binaries.length) {
            await buildDependencies({ targetParams: targets, rebuildOption: rebuildDeps });
            buildLib(targets, { skipXcframework: true });
            languages().forEach(language => language.packageTypes());
        } else if (!await buildOutput(pending, targets, { rebuildOption: rebuildDeps, bindImports, jobs, objects, plans })) {
            throw new Error(`crossbind: no output for ${binaries.join(', ')} on ${params.platform.join(', ')}.`);
        }
    }
    await assembleOutputs(pending, useConfig, plans);
    for (const plan of products) {
        if (state.config !== plan.config) useConfig(plan.config);
        if (plan.output.extension.host) await withAppBuild(async () => {
            for (const { params, binaries } of buildGroups(plan.jobs)) {
                const targetParams = { ...params, runtimeEnv: binaries };
                await buildDependencies({ targetParams, rebuildOption: rebuildDeps });
                buildLib(targetParams, { skipXcframework: true });
            }
        });
        plan.files = await assemble(plan, system);
    }
}

// `pnpm run <script> -- --flag` forwards the `--` literally and commander would then
// treat the flags as positionals. Strip the first separator for commands where every
// argument is an option; `run` keep it for program arguments.
if (['build', 'clean-deps', 'licenses'].includes(argv[2])) {
    const separatorIndex = argv.indexOf('--');
    if (separatorIndex !== -1) argv.splice(separatorIndex, 1);
}

function createListParser(validList) {
    return (value, previous) => {
        const items = value.split(',').map(item => item.trim());
        for (const item of items) {
            if (!validList.includes(item)) {
                throw new Error(`Invalid value: "${item}". Allowed values: ${validList.join(', ')}`);
            }
        }
        return previous ? previous.concat(items) : items;
    };
}

if (project) {
    manageInterrupts();
    for (const command of program.commands) {
        if (['build', 'upload'].includes(command.name())) {
            command.addHelpText('after', '\nPass options to the page tool after --, e.g. crossbind ' + command.name() + ' -- --mode staging.');
        }
    }
    const code = await runToEnd(() => program.parseAsync(argv)).catch(handleFatal);
    if (typeof code === 'number') process.exitCode = code;
} else await program.parseAsync(argv).catch(handleFatal);
