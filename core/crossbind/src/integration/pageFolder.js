import fs from 'node:fs';
import path from 'node:path';
import isInside from './isInside.js';

const MAX_LINKS = 40;

// Where the way to a folder goes on the disk: the folder's own place, then each link's on the way. Neither the folder nor what a link
// leads to need be there yet.
function placesOf(dir, links = []) {
    const parent = path.dirname(dir);
    if (parent === dir) return [dir, ...links];
    const [at, ...passed] = placesOf(parent, links);
    const own = path.join(at, path.basename(dir));
    const there = fs.lstatSync(own, { throwIfNoEntry: false });
    if (there?.isSymbolicLink() && passed.length < MAX_LINKS) return placesOf(path.resolve(at, fs.readlinkSync(own)), [own, ...passed]);
    // What is there may have a short name on Windows as well.
    return [there ? fs.realpathSync.native(own) : own, ...passed];
}
// Dist and dist are one folder on a Mac and on Windows, and so they are one everywhere: a project gets the same answer on every
// machine. Both ways of the letters' case, as ς is σ, and ẞ is ß, only over the other.
const named = (place) => place.normalize().toLowerCase().toUpperCase();
// A link of the tool's own folder goes with what is in it, and the way to crossbind's with the link.
function isIn(dir, parent) {
    const [own] = placesOf(parent);
    return placesOf(dir).some((place) => isInside(named(own), named(place)));
}
// What crossbind's files may go into, where the tool has the one the config names.
const FOLDERS = ['release', 'dist'];

// Stops where a tool's own folder is crossbind's too, or has it in it: a build of the tool's own empties that folder, or makes
// one page of all that is in it.
export default function assertPageFolder(own, { tool, project, outDir }) {
    const stop = (message) => {
        // The developer mends a config here, which a stack of crossbind's own says nothing of.
        const error = new Error(`crossbind: ${message}`);
        error.stack = error.message;
        throw error;
    };
    if (isIn(project, own)) stop(`${tool} writes the page into the project's own folder, among the sources: give the page a folder of its own, as dist.`);
    if (!isIn(outDir, own)) return;
    const [its, crossbinds] = [own, outDir].map((dir) => path.relative(project, dir));
    const free = FOLDERS.find((name) => !isIn(path.join(project, name), own));
    stop(`${tool} has ${its} for its own, and crossbind's files go into ${crossbinds}: ${free ? `outDir: '${free}'` : 'another outDir'} in crossbind.config.js gives them a folder of theirs.`);
}
