import fs from 'node:fs';
import upath from 'upath';
import createBridgeFile from './createInterface.js';
import { findHeaderImports } from './headerImports.js';
import services from './services.js';
import { projectSettings } from './settings.js';

// Metro keeps a header's module as it first transformed it, so a source of the app that imports the header binds it
// again: the functions it names reach the next native build or page load.
export default function bindImports(source, file, target) {
    const { config, isAppSource, resolveNativeImport } = services();
    if (!isAppSource(config.paths.project, file)) return [];
    const headers = findHeaderImports(source, projectSettings(config).ext.header)
        .map(({ specifier }) => resolveNativeImport(specifier, file, target))
        .filter((header) => header && fs.existsSync(header))
        .map((header) => upath.normalize(header));
    return [...new Set(headers)].map((header) => createBridgeFile(header, target));
}
