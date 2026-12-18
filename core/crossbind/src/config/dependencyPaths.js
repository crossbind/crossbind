import fs from 'node:fs';
import { platformSpec } from './platforms.js';
import { archiveOf } from './library.js';
import { publicPlatform } from './targets.js';

export function setDependencyPaths(config) {
    config.allDependencyPaths = {};
    config.targets.forEach((target) => {
        config.allDependencyPaths[target.path] = { cmake: {} };
        const owners = new Map();
        config.allDependencies.forEach((d) => {
            if (d.library) {
                if (publicPlatform(target.platform) !== d.library.platform) return;
                const { dir, libs } = archiveOf(d, target);
                config.allDependencyPaths[target.path].cmake[d.general.name] = `${d.paths.output}/prebuilt`;
                for (const [name, lib] of Object.entries(libs)) {
                    config.allDependencyPaths[target.path][name] = { root: dir, header: dir + '/include', libPath: dir + '/lib', lib, bin: dir + '/bin' };
                }
                return;
            }
            config.allDependencyPaths[target.path].cmake[d.general.name] = `${d.paths.output}/prebuilt`;
            // A package source's recipe can name a library on another platform only (libpng is png16 on Windows).
            const libNames = d.general.packageSource
                ? d.export.libName.filter((name) => [target.path, target.releasePath]
                    .some((targetPath) => fs.existsSync(`${d.paths.output}/prebuilt/${targetPath}/lib/lib${name}.a`)))
                : d.export.libName;
            libNames.forEach((name) => {
                // A project can list a port's packages for several platforms, which share the library's name: the one
                // that serves the target keeps the entry.
                const owner = owners.get(name);
                if (owner && owner !== d && d.functions?.isEnabled?.(target) === false) return;
                owners.set(name, d);
                config.allDependencyPaths[target.path][name] = {
                    root: `${d.paths.output}/prebuilt/${target.path}`,
                };
                const isDynamicLib = (d.forTarget?.(target).libType ?? platformSpec(config, target).spec.libTypes?.[0]) === 'shared';
                const dep = config.allDependencyPaths[target.path][name];
                dep.header = `${dep.root}/include`;
                dep.libPath = `${dep.root}/lib`;
                dep.lib = `${dep.libPath}/lib${name}.${isDynamicLib ? 'so' : 'a'}`;
                dep.bin = `${dep.root}/bin`;
            });
        });
    });
}
