import fs from 'node:fs';
import { findFiles } from 'crossbind/kit';
import services from './services.js';
import { projectSettings } from './settings.js';

// What a build outside crossbind's own steps stamps of C++: the headers and modules under roots and under the project's
// own header and module folders, which may sit outside it, as a shared kit's do.
export default function collectCppSources(roots) {
    const { config, EXCLUDED_DIRS } = services();
    const { ext, header, module } = projectSettings(config);
    const endings = [...ext.header, ...ext.module];
    const pattern = endings.length === 1 ? `**/*.${endings[0]}` : `**/*.{${endings.join(',')}}`;
    const dirs = [...new Set([...roots, ...header, ...module])].filter((dir) => fs.existsSync(dir));
    const files = new Set(dirs.flatMap((dir) => findFiles(pattern, { cwd: dir, ignore: EXCLUDED_DIRS.map((name) => `**/${name}/**`) })));
    return [...files].sort();
}
