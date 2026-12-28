import fs from 'node:fs';
import { join } from 'node:path';
import { checkArch, withLinuxFunction, zipFunction } from '../package.mjs';

// Assembly consumes a prebuilt node-addon output. Revalidate it even on a cache hit.
// Supply private, per-architecture inputs so only the packager's result reaches dist.
export function linuxFunction(name, source, packager, check) {
    const form = name + '-function';
    return {
        name, contract: 13, root: import.meta.dirname,
        outputs: {
            [name]: {
                runsOn: ({ platform, machine, arch, buildType }) => platform === 'linux' && machine?.variant === 'gnu'
                    && ['arm64', 'x64'].includes(arch) && buildType === 'release',
                forms: { linux: [form] },
                product: { facts: () => ({}) },
                assemble({ targets, outDir }) {
                    const made = {};
                    for (const { arch, work } of targets) {
                        check?.(outDir, arch);
                        const file = join(work, 'function');
                        withLinuxFunction(arch, source, work, root => {
                            fs.rmSync(file, { recursive: true, force: true });
                            fs.renameSync(root, file);
                        });
                        made[file] = { arch, form };
                    }
                    return made;
                },
            },
        },
        packager: {
            from: { linux: [form] }, ...packager,
            make(context) {
                // Another provider can offer the same form without running our assembly step.
                checkArch(context.arch);
                return packager.make(context);
            },
        },
    };
}

export default function lambda(source) {
    return linuxFunction('lambda', source, {
        makes: 'lambda-zip',
        inputs: () => [join(import.meta.dirname, '../package.mjs')],
        make: ({ file, arch, work }) => [zipFunction(file, arch, work)],
    });
}
