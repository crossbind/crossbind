import { webExtension } from '../chrome/extension.mjs';

export function firefoxExtension({ id, dataCollection, ...options }) {
    if (typeof id !== 'string' || !/^(?:[\w.-]+@[\w.-]+|\{[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}\})$/i.test(id)) {
        throw new Error('Supply an email-style or UUID Gecko id.');
    }
    return webExtension({
        ...options, name: 'firefox', sources: true, background: 'scripts',
        adapt({ background, browser_specific_settings: settings, ...manifest }) {
            if (!background?.service_worker || background.scripts) throw new Error('Expected an MV3 service worker to adapt.');
            return {
                ...manifest,
                background: { scripts: [background.service_worker] },
                browser_specific_settings: {
                    ...settings,
                    gecko: {
                        ...settings?.gecko, id,
                        data_collection_permissions: dataCollection ?? settings?.gecko?.data_collection_permissions,
                    },
                },
            };
        },
    });
}
