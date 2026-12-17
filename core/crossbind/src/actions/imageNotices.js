import fs from 'node:fs';
import path from 'node:path';
import run from './run.js';
import toolchainNoticesDir from '../utils/toolchainNotices.js';
import { platformSpec } from '../config/platforms.js';
import { getDockerImage, imageRoleFor } from '../utils/pullDockerImage.js';
import { languageNotices } from '../utils/languages.js';

const imageFile = (config, target) => path.join(config.paths.build, toolchainNoticesDir(target.platform), 'image.txt');

// Each language's notices beside the build, as Rust's standard library's.
const languageDirs = (config, target) => languageNotices().map((notices) => path.join(config.paths.build, toolchainNoticesDir(target.platform), notices.dir));

// A build whose notices were copied before a language's were copies them again.
export const hasImageNotices = (config, target) => fs.existsSync(imageFile(config, target)) && languageDirs(config, target).every((dir) => fs.existsSync(dir));

// An image's licenses can be shared by all its link steps.
export default function copyImageNotices(config, target) {
    const image = getDockerImage(imageRoleFor(target));
    if (hasImageNotices(config, target) && fs.readFileSync(imageFile(config, target), 'utf8') === image) return;
    languageDirs(config, target).forEach((dir) => fs.mkdirSync(dir, { recursive: true }));
    const notices = toolchainNoticesDir(target.platform);
    run(config, 'sh', ['-c', [
        `mkdir -p ${notices}`,
        ...platformSpec(config, target).spec.notices({ dir: notices }),
        ...languageNotices().flatMap((given) => given.script(notices)),
    ].join('; ')], null, target);
    fs.mkdirSync(path.dirname(imageFile(config, target)), { recursive: true });
    fs.writeFileSync(imageFile(config, target), image);
}
