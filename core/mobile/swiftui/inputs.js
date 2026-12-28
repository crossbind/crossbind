import fs from 'node:fs';
import { dirname, join } from 'node:path';

// Xcode accepts spaces and Swift extensions such as Counter+Model.swift.
// Keep build settings, relative traversal and symlinks out of the generated project.
export function checkInputs(root, files) {
    if (!fs.lstatSync(root, { throwIfNoEntry: false })?.isDirectory()) throw new Error('Missing SwiftUI directory: ' + root);
    const seen = new Set();
    for (const file of files) {
        const parts = file.split('/');
        if (!parts.every(part => /^\w[\w.+ -]*$/.test(part) && !/[. ]$/.test(part) && part.toLowerCase() !== 'node_modules')) {
            throw new Error('Invalid SwiftUI path: ' + file);
        }
        if (seen.has(file.toLowerCase())) throw new Error('Duplicate SwiftUI path: ' + file);
        seen.add(file.toLowerCase());
        let source = root;
        for (const [index, part] of parts.entries()) {
            source = join(source, part);
            const stat = fs.lstatSync(source, { throwIfNoEntry: false });
            if (index === parts.length - 1 ? !stat?.isFile() : !stat?.isDirectory()) {
                throw new Error('Missing or unsafe SwiftUI file: ' + file);
            }
        }
    }
}

export function stageInputs(root, directory, files) {
    checkInputs(root, files);
    fs.mkdirSync(directory);
    for (const file of files) {
        const dest = join(directory, file);
        fs.mkdirSync(dirname(dest), { recursive: true });
        fs.copyFileSync(join(root, file), dest, fs.constants.COPYFILE_EXCL);
    }
}
