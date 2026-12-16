// Keep the page's named exports at the root until the app and examples use /page.
export * from './index.js';

import legacy from './crossbind.extension.js';

export default function preview(options) {
    const { name, root, app, fromApp, replaces } = legacy(options);
    return { name, root, contract: 13, gives: { 'app:part': { ...app, roles: replaces, options: fromApp } } };
}
