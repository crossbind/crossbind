import fs from 'node:fs';
import path from 'node:path';
import {
    imageOf, isFolder, metadataTexts, readMetadata, sizeOf, stringList, takenNames,
} from '@crossbind/core-store-kit';
import { snapIcon } from '@crossbind/extension-snap';

// A snap's page in the Snap Store has one language.
const STORE = { name: 'the Snap Store', listing: "a snap's page", folder: path.join('store', 'snap-store') };
export const SNAP_PAGE = STORE.folder;
const TEXTS = {
    title: { most: 40 },
    summary: { most: 128 },
    description: { file: 'description.txt', most: 4096 },
    website: { most: Infinity },
    contact: { most: Infinity },
};
const IMAGE_FILE = /\.(png|jpe?g)$/i;
const SCREENSHOTS = 'screenshots';
const typeOf = (name) => (IMAGE_FILE.test(name) ? ['icon', 'banner'].find((type) => path.parse(name).name === type) : undefined);

const RULES = {
    icon: { what: 'an icon', least: [40, 40], most: [512, 512], ratio: [1, 1], bytes: 256_000 },
    banner: { what: 'a banner', least: [720, 240], most: [4320, 1440], ratio: [3, 3], bytes: 2_000_000 },
    screenshot: { what: 'a screenshot', least: [480, 480], most: [3840, 2160], ratio: [0.5, 2], bytes: 2_000_000 },
};
const RATIOS = { icon: 'square', banner: '3 times as wide as high', screenshot: 'at most twice as long as short' };

function imageProblem(project, type, file) {
    const shown = path.relative(project, file);
    const { what, least, most, ratio, bytes } = RULES[type];
    const image = imageOf(file);
    if (!image) return `crossbind: ${shown} holds no PNG or JPEG image, as an empty file or a Git LFS pointer does: put the image there, or remove the file.`;
    const { width, height } = image;
    const isSized = width >= least[0] && height >= least[1] && width <= most[0] && height <= most[1];
    if (!isSized || width / height < ratio[0] || width / height > ratio[1]) {
        return `crossbind: ${shown} is ${sizeOf(image)}, and the Snap Store takes ${what} of ${least.join(' × ')} to ${most.join(' × ')}, ${RATIOS[type]}.`;
    }
    const size = fs.statSync(file).size;
    return size > bytes ? `crossbind: ${shown} is ${Math.ceil(size / 1000)} KB, and the Snap Store takes ${bytes / 1000} KB at most of ${what}.` : null;
}

// The app's own icon as the Store takes one, in the folder: a rich one is too heavy at the largest size.
export function ownIcon(icon, folder) {
    const file = path.join(folder, 'icon.png');
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(file, [512, 256].map((size) => snapIcon(icon, size)).find(({ length }) => length <= RULES.icon.bytes));
    return file;
}

// The page store/snap-store holds, with what the Store would refuse of its images; null without one.
export function readSnapPage(project) {
    const folder = path.join(project, STORE.folder);
    if (!fs.existsSync(folder)) return null;
    const names = takenNames(STORE, project, folder, (name, isDir) => (isDir ? name === SCREENSHOTS : ['store.json', TEXTS.description.file].includes(name) || typeOf(name) !== undefined));
    const file = path.join(folder, 'store.json');
    const json = readMetadata(project, file, ['title', 'summary', 'website', 'contact', 'categories']);
    const shots = path.join(folder, SCREENSHOTS);
    const images = {
        icon: names.filter((name) => typeOf(name) === 'icon').map((name) => path.join(folder, name)),
        banner: names.filter((name) => typeOf(name) === 'banner').map((name) => path.join(folder, name)),
        screenshot: fs.existsSync(shots) && isFolder(shots) ? takenNames(STORE, project, shots, (name, isDir) => !isDir && IMAGE_FILE.test(name)).map((name) => path.join(shots, name)) : [],
    };
    const twice = ['icon', 'banner'].filter((type) => images[type].length > 1).map((type) => `crossbind: ${STORE.folder} has two files of the ${type}, and the Snap Store takes one: keep one.`);
    const page = {
        texts: metadataTexts(STORE, project, file, json, TEXTS),
        ...(Object.hasOwn(json, 'categories') && { categories: stringList(json.categories, `${path.relative(project, file)}.categories`) }),
        images: Object.fromEntries(Object.entries(images).filter(([, files]) => files.length > 0)),
    };
    if (!Object.keys(page.texts).length && !page.categories && !Object.keys(page.images).length) return null;
    const refused = Object.entries(page.images).flatMap(([type, files]) => files.map((one) => imageProblem(project, type, one)).filter(Boolean));
    return { ...page, problems: [...twice, ...refused] };
}
