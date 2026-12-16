import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { installedPlatforms, publicPlatform } from '../config/platformNames.js';

// This committed JSON is the one digest table for the CLI, release manifests and release assets.
// scripts/pin-docker-image.js replaces it from the image workflow's verified `digests` artifact.
const table = createRequire(import.meta.url)('../assets/toolchain-digests.json');
const REGISTRY = table.registry;
const imageKeys = Object.keys(table.images).filter(key => key !== 'base');
const variableFor = role => 'CROSSBIND_IMAGE_' + role.toUpperCase().replaceAll('-', '_');
export const imageVariables = Object.fromEntries(imageKeys.map(role => {
    const variable = variableFor(role);
    return [variable.replace('CROSSBIND_', 'DOCKER_'), variable];
}));

export const imageName = ref => ref.split('@')[0].split('/').pop();

// The image manifest can carry an output-specific variant of a platform's image.
export function imageRoleFor(target) {
    const ref = installedPlatforms().get(publicPlatform(target?.platform))?.platform.image;
    if (!ref) return 'web';
    const role = imageName(ref);
    const variant = role + '-' + target.runtimeEnv;
    return target.runtimeEnv && imageKeys.includes(variant) ? variant : role;
}

export function imageArchitecture(role) {
    const platforms = Object.keys(table.images[role]?.platforms ?? {});
    return platforms.length === 1 ? platforms[0] : undefined;
}

const warned = new Set();
function warnOnce(message) {
    if (warned.has(message)) return;
    warned.add(message);
    console.warn(message);
}

// An override is one of three distinct situations, and only the first keeps the reproducibility
// guarantee: same digest from another registry, a digest the release does not ship, or a bare tag.
export function resolveRef(role, expected) {
    const key = variableFor(role);
    const explicit = process.env[key];
    if (explicit) {
        if (explicit !== expected) {
            warnOnce(explicit.includes('@sha256:')
                ? `crossbind: unsupported toolchain override - ${key} pins a digest the release does not ship (${explicit}).`
                : `crossbind: mutable override - ${key} names the tag ${explicit}; the reproducibility guarantee is disabled.`);
        }
        return explicit;
    }

    const mirror = process.env.CROSSBIND_REGISTRY_MIRROR;
    const at = expected.indexOf('@');
    if (mirror && at !== -1) {
        warnOnce(`crossbind: pulling from the registry mirror ${mirror} (same digest as the release).`);
        return `${mirror.replace(/\/+$/, '')}/${expected.slice(0, at).split('/').pop()}${expected.slice(at)}`;
    }
    return expected;
}

export function getDockerImage(role = 'web', platform) {
    if (!imageKeys.includes(role)) throw new Error(`crossbind: unknown docker image role "${role}".`);
    const image = table.images[role];
    const digest = platform ? image.platforms[platform] : image.index;
    if (!digest) throw new Error(`crossbind: no ${role} image for ${platform}.`);
    return resolveRef(role, `${REGISTRY}/${role}@${digest}`);
}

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

export default function pullDockerImage(role = 'web', platform) {
    pullImage(getDockerImage(role, platform));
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
