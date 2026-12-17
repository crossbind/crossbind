// Populate the offline Cargo and Conan stores. Ports are already installed. Only warm the ones
// imported by the template, since linking zlib (also through TIFF) conflicts with Conan's zlib.
// usage: node warm.js <template dir>
import fs from 'node:fs';
import path from 'node:path';
import { PACKAGES, configSource, projectManifest } from './packages.js';

const template = process.argv[2];
const imported = PACKAGES.filter(({ use }) => use.import);
const ids = PACKAGES.filter(({ source, use }) => source !== 'port' || use.import).map(({ id }) => id);

fs.writeFileSync(path.join(template, 'package.json'), projectManifest(ids));
fs.writeFileSync(path.join(template, 'crossbind.config.js'), configSource(ids));
fs.writeFileSync(path.join(template, 'src', 'main.js'), imported.map(({ use }) => `import { ${use.names.join(', ')} } from '${use.import}';\n`).join(''));
