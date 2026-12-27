import path from 'node:path';
import { snapName } from '@crossbind/extension-snap';
import { SNAP_PAGE, readSnapPage } from './snapStorePage.js';
import { CREDENTIALS_VARIABLE } from './signIn.js';

export const REGISTER = 'https://dashboard.snapcraft.io/register-snap/';
const IMAGES = { icon: 'icon', banner: 'banner' };

function pageLine({ texts, categories, images }) {
    return `${SNAP_PAGE}: ${[
        ...Object.keys(texts), ...(categories ? ['categories'] : []),
        ...Object.entries(images).map(([type, files]) => IMAGES[type] ?? `${files.length} screenshot${files.length > 1 ? 's' : ''}`),
    ].join(', ')}`;
}

// What crossbind store says of the Snap Store.
export function snapStoreGuide({ project, product }) {
    const problems = [];
    const attempt = (read) => {
        try {
            return read();
        } catch (error) {
            problems.push(error.message);
            return null;
        }
    };
    const name = attempt(() => snapName(project.name)) ?? project.name;
    const page = attempt(() => readSnapPage(project.root));
    const sends = [...(page ? [pageLine(page)] : []), ...(product.icon && !page?.images.icon ? ["the app's own icon, where the page has none"] : [])];
    return {
        uploads: ['a snap for each architecture, on a testing channel: edge, or the one --channel names'],
        releases: ['the newest snaps the testing channels have, on stable, to the share of devices --rollout gives at first', ...(sends.length > 0 ? ['with them, what --send sends'] : [])],
        sends,
        problems: [...problems, ...page?.problems ?? []],
        where: 'the Snap Store',
        steps: [
            { text: `Register the name ${name}, which name in crossbind.config.js gives, with the account that uploads.`, url: REGISTER },
            { text: `The first snap brings its title, summary and description to the page; ${path.join(SNAP_PAGE, 'store.json')}, description.txt and screenshots/ send the rest.` },
            { text: 'A person may look at the first snap, and at one with a new permission: later ones go out by themselves.' },
            { text: "A permission the user turns on, as the camera, is on from the start once the Store's reviewers allow it: ask in the forum's store-requests category.", url: 'https://forum.snapcraft.io/c/store-requests/19' },
            { text: `For CI: set ${CREDENTIALS_VARIABLE} to what snapcraft export-login --snaps ${name} --acls package_access,package_push,package_release,package_update - prints.` },
        ],
    };
}
