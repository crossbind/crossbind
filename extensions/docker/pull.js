import { execFileSync } from 'node:child_process';

const pulledRefs = new Set();

// `docker images -q` can't resolve digest refs; `inspect` handles both.
function isImagePresent(ref) {
    try {
        execFileSync('docker', ['image', 'inspect', ref], { stdio: 'ignore' });
        return true;
    } catch {
        return false;
    }
}

// An image this machine lacks, pulled by its reference: a platform image or a tool image.
export function pullImage(ref) {
    if (pulledRefs.has(ref)) return;

    if (!isImagePresent(ref)) {
        console.log('');
        console.log('===========================================================');
        console.log('============= Downloading the docker image... =============');
        console.log('===========================================================');
        console.log('');
        try {
            execFileSync('docker', ['pull', ref], { stdio: 'inherit' });
        } catch (error) {
            if (error.code === 'ENOENT') {
                throw new Error('crossbind: this build runs in Docker, which is not on the PATH: install Docker Desktop (https://docs.docker.com/get-started/get-docker/), start it and build again.', { cause: error });
            }
            // Docker Desktop's Resource Saver stops the engine after a few idle minutes and answers
            // `image inspect` from a cache with "No such image" meanwhile; the pull attempt has started
            // the engine, so only a second lookup tells whether the image is really missing. A local-only
            // tag (a dev image override) lands here too: its pull is denied, yet the image is present.
            if (!isImagePresent(ref)) throw error;
            console.log(`crossbind: ${ref} is present locally, so the failed pull is ignored.`);
        }
        console.log('');
        console.log('===========================================================');
        console.log('');
    }

    pulledRefs.add(ref);
}
