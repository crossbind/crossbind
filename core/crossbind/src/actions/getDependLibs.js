import { platformSpec } from '../config/platforms.js';
import { archiveOf } from '../config/library.js';
import findFiles from '../kit/findFiles.js';
import state from '../state/index.js';
import { getFilteredTargetSpec } from './target.js';

export default function getDependLibs(target) {
    let dependLibs = [
        ...findFiles(`${state.config.paths.build}/Source-Release/${target.path}/dependencies/**/*.a`, { cwd: state.config.paths.project }),
    ];
    state.config.dependencyParameters.getCmakeDepends(target).forEach((d) => {
        if (d.library) {
            dependLibs.push(...Object.values(archiveOf(d, target).libs));
        } else if (d.export.libName) {
            const ignoreLibNames = getFilteredTargetSpec(d?.targetSpecs, target).map(s => s.ignoreLibName).flat();
            d.export.libName.forEach((fileName) => {
                if (ignoreLibNames?.includes(fileName)) return;
                // On Android a package ships the shared library React Native packages, which an app carries beside
                // its host.
                const extensions = platformSpec(state.config, target).spec.libTypes?.includes('shared') ? ['a', 'so'] : ['a'];
                const libsIn = (targetPath) => extensions
                    .map((extension) => findFiles(`${d.paths.output}/prebuilt/${targetPath}/lib/lib${fileName}.${extension}`, { cwd: d.paths.project }))
                    .find((found) => found.length > 0) ?? [];
                let libPaths = libsIn(target.path);
                if (libPaths.length === 0) {
                    libPaths = libsIn(target.releasePath);
                }
                dependLibs.push(...libPaths);
            });
        }
    });

    dependLibs = [...new Set(dependLibs)];
    return dependLibs;
}
