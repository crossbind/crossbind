// An option of the app by its path, as app({ … }) in crossbind.config.js takes it: window.width is app({ window: { width } }).
export const appOptionName = (option) => `app({ ${option.split('.').reduceRight((inner, key) => (inner ? `${key}: { ${inner} }` : key), '')} })`;

// Extensions take their own options in their calls.
const APP_KEYS = ['category', 'copyright', 'encryption', 'fileTypes', 'files', 'icon', 'id', 'ios', 'links', 'macos', 'name',
    'permissions', 'privacy', 'team', 'urlSchemes', 'window'];

export function checkedAppKeys(app) {
    if ('without' in app) throw new Error('crossbind: app({ without }) in crossbind.config.js is no longer read: name what to leave out in without, beside the libraries it leaves out.');
    const unread = Object.keys(app).find((key) => !APP_KEYS.includes(key));
    if (unread) {
        throw new Error(`crossbind: ${appOptionName(unread)} in crossbind.config.js is none of app's options: app takes ${APP_KEYS.join(', ')}. An extension takes its own options in its call, as extensions: [acme({ … })].`);
    }
    return app;
}
