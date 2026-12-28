import fs from 'node:fs';
import { join } from 'node:path';
import { linuxFunction } from '../platform-lambda/provider/index.mjs';
import { checkVercel, writeOutput } from './package.mjs';

export default function vercel(source) {
    return linuxFunction('vercel', source, {
        makes: 'vercel-build-output',
        inputs: () => ['provider.mjs', 'package.mjs', 'serve.mjs'].map(name => join(import.meta.dirname, name)),
        make({ work, arch, file }) {
            // Copy the private input before adding Vercel metadata. Keep its cache key stable.
            const dir = join(work, arch);
            fs.rmSync(dir, { recursive: true, force: true });
            const root = join(dir, 'function');
            fs.cpSync(file, root, { recursive: true });
            writeOutput(root, join(dir, '.vercel', 'output'), arch);
            return [dir];
        },
    }, checkVercel);
}
