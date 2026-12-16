// @crossbind/extension-app/page as an app's page imports it, which an app's bundler plugin takes from here: crossbind's own, with what
// crossbind's own extensions give the page. This, app.d.ts and package.json's dependencies alone name them.
import { app as ownApp } from 'crossbind/runtime/app.js';
import { app as files } from '@crossbind/extension-files/page';
import { app as links } from '@crossbind/extension-links/page';

export * from 'crossbind/runtime/app.js';
export { back } from '@crossbind/extension-back/page';
export { dialog } from '@crossbind/extension-dialog/page';
export { menu, notification, tray } from '@crossbind/extension-menu/page';
export { shell } from '@crossbind/extension-shell/page';

export const app = {
    ...ownApp, ...files, ...links,
};
