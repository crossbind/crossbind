#!/usr/bin/env node

import { pagesFor } from './page/build.js';
import { runToEnd, running } from './page/session.js';
import { createNativeBridges } from './actions/nativeBridges.js';
import { targetPathOf } from './utils/targets.js';
import addPublishing, { buildProject, stagePackage } from './publish/commands.js';
import { assemble, assemblyOf } from './publish/distribution.js';
import loadConfig, { projectOf } from './config/loadConfig.js';
import { buildOutput, assembleOutputs, writeInto } from './build/output.js';
import fs from 'node:fs';
import addCommands from './run/extensionCommands.js';
import { Option } from 'commander';

import { loadProject, useConfig } from './config/project.js';
import { buildGroups, licenseGroups, linePlatforms, prepare, splitNames } from './config/commands.js';
import { addSystemCommands, createProgram, handleFatal } from './program.js';
import addExtension from './actions/addExtension.js';
import { writeDerivedManifest } from './actions/commandLicense.js';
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

const config = await loadProject();
const buildTypes = [...new Set(config.targets.map(target => target.buildType))];

process.on('uncaughtException', handleFatal);
process.on('unhandledRejection', handleFatal);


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
    .option('--stage-package <directory>', 'save one Android or iOS release for upload using CROSSBIND_BUILD_NUMBER')
    .option('--rebuild-deps [list]', 'rebuild dependencies from source instead of using prebuilt (all, or a comma-separated list of names)')
    .option('--bind-imports', "also bind what the app's JavaScript imports into browser binaries (node binaries always do), for a page that resolves those imports itself")
    .action(async (options) => {
        const { rebuildDeps, bindImports, stagePackage: directory, buildType, ...targets } = options;
        if (directory !== undefined) {
            if (buildType && (buildType.length !== 1 || buildType[0] !== 'release')) throw new Error('crossbind: --stage-package requires a release build.');
            return stagePackage(config, { ...targets, stagePackage: directory }, driver(rebuildDeps, bindImports), rebuildDeps);
        }
        const jobs = await prepare(config, options, { building: true });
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

program.command('add')
    .description("install an extension's package with the project's package manager and list it in crossbind.config.js's extensions, with a library's packages for the project's platforms")
    .argument('<package>', "the package as a package manager takes it: its name, name@version or a path to it")
    .addOption(new Option('-p, --platform <platform>', "the platforms to install a library's packages for (without it, those the project builds)").argParser(splitNames))
    .action(async (spec, { platform }) => {
        await addExtension(spec, { config, platforms: linePlatforms(platform) });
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
        const groups = await licenseGroups(config, options);
        const commands = groups.length === 1 && groups[0].commands;
        if (options.package && !commands && groups.some(group => !group.addon)) {
            throw new Error(`crossbind licenses --package writes the license files of a Node-API package; pass -o node-addon.`);
        }
        const collected = [];
        const unnoticed = [];
        for (const { config, platform, output, outputs, hasHost, addon } of groups) {
            useConfig(config);
            const rows = await collectLicenseRows(config, platform, { output, outputs, hasHost });
            if (options.check) unnoticed.push(...missingNotices(rows, { platform, kind: addon ? 'addon' : output }));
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
            const file = typeof options.notices === 'string' ? options.notices : `${config.paths.project}/THIRD-PARTY-NOTICES.md`;
            fs.writeFileSync(file, formatNoticesMarkdown(rows, nodePackageMeta(config)));
            logger.info(`crossbind: wrote ${file}`);
        }
        if (options.sbom) {
            // Without a path, write where the package says its SBOM lives. A -bin package declares
            // that in crossbind.provenance.sbom and the publish gate checks exactly that path, so
            // taking it from there is what keeps `--sbom` from needing the path spelled out again
            // in every package - and from disagreeing with the gate when one of them is edited.
            const file = typeof options.sbom === 'string'
                ? options.sbom
                : `${config.paths.project}/${declaredSbomPath(config.paths.project) ?? 'sbom.cdx.json'}`;
            const target = { name: config.package?.name, version: config.package?.version };
            fs.writeFileSync(file, formatCycloneDxSbom(rows, target));
            logger.info(`crossbind: wrote ${file}`);
        }
        if (options.json) {
            const file = typeof options.json === 'string' ? options.json : `${config.paths.project}/licenses.json`;
            fs.writeFileSync(file, `${JSON.stringify(rows, null, 2)}\n`);
            logger.info(`crossbind: wrote ${file}`);
        }
        if (options.package && commands) {
            const target = groups[0].config.targets.find(t => t.output === groups[0].output && t.buildType === 'release');
            writeDerivedManifest(groups[0].config, target, rows);
        } else if (options.package) {
            const meta = nodePackageMeta(config);
            const expression = writeNodePackageLicense(config.paths.project, { ...meta, rows: shippedRows(rows, meta) });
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
            const match = config.allDependencies.find((d) => identityNames(d).includes(given));
            return match ? match.general.name : given;
        });
        const removed = cleanDepsCache(config.paths.cache, dirNames);
        if (removed.length === 0) {
            logger.info('crossbind: no rebuilt dependency cache to remove.');
        } else {
            logger.info(`crossbind: removed rebuilt cache for: ${removed.join(', ')}.`);
        }
    });

addSystemCommands(program);
addPublishing(program, config, driver());
addCommands(program, config, driver());

function driver(rebuildDeps, bindImports) {
    const pages = pagesFor(words);
    return {
        words,
        use: useConfig,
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
        useConfig(config);
        const targets = { ...params, output: binaries.length ? binaries : [...new Set(config.targets.map(target => target.output))] };
        if (config.library?.recipe) {
            await buildDependencies(config, { targetParams: targets, rebuildOption: rebuildDeps });
            await buildExternal(config, targets);
            if (binaries.length && config.library?.programs) await buildOutput(config, pending, targets, { programsOnly: true });
        } else if (!binaries.length) {
            await buildDependencies(config, { targetParams: targets, rebuildOption: rebuildDeps });
            buildLib(config, targets);
            languages().forEach(language => language.packageTypes());
        } else if (!await buildOutput(config, pending, targets, { rebuildOption: rebuildDeps, bindImports, jobs, objects, plans })) {
            throw new Error(`crossbind: no output for ${binaries.join(', ')} on ${params.platform.join(', ')}.`);
        }
    }
    await assembleOutputs(pending, useConfig, plans);
    const placing = new Map();
    for (const plan of products) {
        const config = plan.config;
        useConfig(config);
        let host;
        if (plan.output.extension.host) {
            for (const { params, binaries } of buildGroups(plan.jobs)) {
                const targetParams = { ...params, output: binaries };
                await buildDependencies(config, { targetParams, rebuildOption: rebuildDeps });
                buildLib(config, targetParams, { forHost: true });
            }
            const targets = plan.jobs.map(({ target }) => ({
                ...target, path: targetPathOf(target), releasePath: targetPathOf({ ...target, buildType: 'release' }),
            }));
            const bridges = createNativeBridges(config, targets).headers.flatMap(header => header.bridge ?? []);
            host = { targets, bridges };
        }
        const assembly = assemblyOf(plan, system);
        if (plan.output.build) {
            for (const { params, binaries } of buildGroups(plan.jobs)) {
                const built = await buildOutput(config, pending, { ...params, output: binaries }, {
                    assembly, rebuildOption: rebuildDeps, bindImports, jobs, objects, plans: [plan],
                });
                if (!built) throw new Error(`crossbind: no output for ${plan.output.name} on ${plan.platform}.`);
            }
        }
        // An output that writes a folder of the project assembles once all its builds are done and the folder is written.
        if (plan.output.into) placing.set(plan, { assembly, host });
        else plan.files = await assemble(plan, assembly, host);
    }
    const placed = new Set();
    for (const [plan, { assembly, host }] of placing) {
        useConfig(plan.config);
        if (!placed.has(plan.output.name)) await writeInto(plan.config, plan.output.name, system);
        placed.add(plan.output.name);
        plan.files = await assemble(plan, assembly, host);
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

manageInterrupts();
for (const command of program.commands) {
    if (['build', 'upload'].includes(command.name())) {
        command.addHelpText('after', '\nPass options to the page tool after --, e.g. crossbind ' + command.name() + ' -- --mode staging.');
    }
}
const code = await runToEnd(() => program.parseAsync(argv)).catch(handleFatal);
if (typeof code === 'number') process.exitCode = code;
