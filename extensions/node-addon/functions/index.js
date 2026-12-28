import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { dirname, join } from 'node:path';
import nodeAddon from '../index.js';
import { checkAddon, checkArch, checkVercel, stage, writeOutput, zipFunction } from './files.js';
import { handlerSource } from './handler.js';
import { checkRuntimePackages, stageRuntimePackages } from './runtimePackages.js';

const addon = nodeAddon().outputs['node-addon'];

function checkProject({ name }) {
    if (typeof name !== 'string' || !/^[a-z0-9_-][a-z0-9_.-]*$/i.test(name)) {
        throw new Error('Expected a simple project name for the native function loader.');
    }
    return {};
}

// Two machines can supply different data and environment settings under the same names.
async function stageFunction(project, target, script, source, runtimePackages) {
    const { arch, data, files, work } = target;
    const [binary] = Object.keys(files);
    const loader = project.name + '.native.cjs';
    const made = await addon.assemble({ project, work, data, targets: [target] });
    const dir = join(work, 'function');
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir);
    stage(join(work, binary), join(dir, binary));
    checkAddon(join(dir, binary), arch);
    for (const [from, name] of Object.entries(made)) {
        if (name !== loader && (!name.startsWith('data/') || name.split('/').some(part => !part || part === '.' || part === '..' || /[\\:]/.test(part)))) {
            throw new Error('Invalid function data path ' + name);
        }
        const to = join(dir, name);
        if (fs.existsSync(to)) throw new Error('Duplicate function file ' + name);
        fs.mkdirSync(dirname(to), { recursive: true });
        const file = name === loader ? join(work, from) : from;
        stage(file, to, fs.lstatSync(file).isDirectory());
    }
    stageRuntimePackages(project.root, dir, arch, runtimePackages);
    fs.writeFileSync(join(dir, script), source);
    return dir;
}

function descriptor(name, handler, runtimePackages, packager) {
    const form = name + '-function';
    const aws = name === 'lambda';
    const sourceFor = (project, arches) => handlerSource(project, handler, aws ? 'handler' : 'default', runtimePackages, arches);
    return {
        name, contract: 13, root: dirname(import.meta.dirname), options: { handler, runtimePackages },
        async doctor({ project, config }) {
            if (config.output && ![config.output].flat().includes(name)) return [];
            const lines = [];
            try {
                checkProject(project);
                // Resolve imports and check the export in memory, before building any native code.
                const selected = typeof config.arch === 'function'
                    ? config.arch({ platform: 'linux', output: name, threading: 'mt', buildType: 'release' })
                    : config.arch;
                const arches = selected == null ? ['x64', 'arm64'] : [selected].flat().filter(arch => arch === 'x64' || arch === 'arm64');
                if (!arches.length) throw new Error('Select x64 or arm64 for Linux functions.');
                for (const arch of arches) checkRuntimePackages(project.root, arch, runtimePackages);
                await sourceFor(project, arches);
                lines.push({ ok: `Handler ${handler} bundles for ${name}.` });
            } catch (error) {
                lines.push({ fail: `Cannot bundle ${handler}. ${error.message}` });
            }
            if (aws && spawnSync('zip', ['-v'], { stdio: 'ignore', timeout: 5000, env: { ...process.env, ZIPOPT: '' } }).status !== 0) {
                lines.push({ fail: 'Install zip on the build host and put it on PATH to package the Lambda function.' });
            }
            return lines;
        },
        outputs: {
            [name]: {
                runsOn: ({ platform, machine, arch, buildType }) => platform === 'linux' && machine?.variant === 'gnu'
                    && ['arm64', 'x64'].includes(arch) && buildType === 'release',
                forms: { linux: [form] },
                product: { facts: ({ project }) => checkProject(project) },
                bundled: addon.bundled,
                binding: { compileFlags: addon.binding.compileFlags },
                inputs: addon.inputs,
                build(context) {
                    // Keep the intermediate private to this build, including on cache hits.
                    const [file] = addon.build(context);
                    return { [file]: {} };
                },
                async assemble({ project, targets, outDir }) {
                    const source = await sourceFor(project, targets.map(target => target.arch));
                    const outputs = {};
                    for (const target of targets) {
                        const { arch } = target;
                        checkArch(arch);
                        if (!aws) checkVercel(outDir, arch);
                        const file = await stageFunction(project, target, aws ? 'index.mjs' : 'serve.mjs', source, runtimePackages);
                        outputs[file] = { form, arch };
                    }
                    return outputs;
                },
            },
        },
        packager: {
            from: { linux: [form] },
            // Directory fingerprints normally skip node_modules. These are selected runtime files.
            inputs: ({ file }) => Object.keys(runtimePackages).length ? [join(file, 'node_modules')] : [],
            ...packager,
        },
    };
}

export function lambda({ handler = 'index.mjs', runtimePackages = {} } = {}) {
    return descriptor('lambda', handler, runtimePackages, {
        makes: 'lambda-zip',
        make: ({ file, arch, work }) => [zipFunction(file, arch, work)],
    });
}

export function vercel({ handler = 'serve.mjs', runtimePackages = {} } = {}) {
    return descriptor('vercel', handler, runtimePackages, {
        makes: 'vercel-build-output',
        make({ file, arch, work }) {
            checkArch(arch);
            const dir = join(work, arch);
            fs.rmSync(dir, { recursive: true, force: true });
            const root = join(dir, 'function');
            fs.cpSync(file, root, { recursive: true });
            writeOutput(root, join(dir, '.vercel', 'output'), arch);
            return [dir];
        },
    });
}
