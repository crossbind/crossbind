import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

// Upstream truth (license, provenance identity) lives on the FAMILY package (contract D);
// variants depend on their family. Its package.json is read in the folder Node would load the family from, whatever
// its exports name; a package that is its own family is read where it is, linked or installed.
export default function familyManifestOf(node) {
    const familyName = node.general?.alias?.package;
    if (!familyName || !node.paths?.project) return null;
    const own = node.package?.name === familyName ? [node.paths.project] : [];
    const installed = createRequire(path.join(node.paths.project, 'package.json')).resolve.paths(familyName) ?? [];
    const dir = [...own, ...installed.map((folder) => path.join(folder, familyName))].find((folder) => fs.existsSync(path.join(folder, 'package.json')));
    if (!dir) return null;
    const manifestPath = fs.realpathSync(path.join(dir, 'package.json'));
    return { manifest: JSON.parse(fs.readFileSync(manifestPath, 'utf8')), dir: path.dirname(manifestPath) };
}
