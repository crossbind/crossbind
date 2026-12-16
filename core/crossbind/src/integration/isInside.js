import path from 'node:path';

// Whether a file is in a folder, or is that folder. A name may begin with two dots, as ..apps, and on Windows two drives have no way
// from one to the other.
export default function isInside(dir, file) {
    const way = path.relative(dir, file);
    return way !== '..' && !way.startsWith(`..${path.sep}`) && !path.isAbsolute(way);
}
