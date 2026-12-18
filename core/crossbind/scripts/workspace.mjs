// Build inputs for this repository only. This file is left out of the npm package.
import { publicPlatform } from '../src/config/platformNames.js';
import { deriveLicenseExpression, formatCycloneDxSbom, formatNoticeSections } from '../src/utils/licenseReport.js';
import { DOCKER_BASE } from '../src/utils/replaceBasePathForDocker.js';
import { SBOM_FILE } from '../src/utils/packageLicense.js';

// The release checks inspect the same paths and metadata that a build writes.
export const buildLayout = { containerPath: DOCKER_BASE, sbom: SBOM_FILE, platform: publicPlatform };

export function packageNotices(rows, { name, version }) {
    return {
        license: deriveLicenseExpression(rows),
        notices: formatNoticeSections(rows).join('\n\n'),
        sbom: formatCycloneDxSbom(rows, { name, version }),
    };
}
