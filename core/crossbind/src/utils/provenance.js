import os from 'node:os';
import state from '../state/index.js';
import familyManifestOf from './familyManifest.js';
import { getDockerImage, imageRoleFor } from './pullDockerImage.js';
import { platformContext, platformSpec } from '../config/platforms.js';

// K4 (contract): -bin packages carry a machine-readable provenance block documenting
// the reproducible recipe of the shipped binaries - producing recipe package, upstream
// source hash and build environment. Everything is derived; nothing is hand-maintained.

export default function buildProvenance(target) {
    const manifest = state.config.package || {};
    const family = familyManifestOf(state.config);
    if (!family) {
        throw new Error(`crossbind: cannot resolve the family recipe package of "${manifest.name}" - required for provenance (contract K4).`);
    }
    const { getURL, sha256 } = state.config.build;
    if (!sha256) {
        throw new Error(`crossbind: the recipe of "${manifest.name}" declares no source sha256 - required for provenance (contract K4).`);
    }
    const provider = platformSpec(state.config, target);
    const identity = provider.spec.identity?.(platformContext(state.config, provider));
    return {
        recipe: { name: family.manifest.name, version: family.manifest.version, nativeVersion: manifest.nativeVersion },
        source: { url: getURL(manifest.nativeVersion), sha256 },
        environment: {
            builder: identity ? 'host' : 'docker',
            // The digest-pinned image is the canonical reproduction environment either way.
            dockerImage: getDockerImage(imageRoleFor(target)),
            ...(identity ? { hostPlatform: `${os.platform()}-${os.arch()}`, toolchain: identity } : {}),
        },
        // Full statically-linked component inventory with per-source hashes (contract E).
        sbom: state.config.library ? 'dist/sbom.cdx.json' : `dist/prebuilt/${target.path}/sbom.cdx.json`,
    };
}
