import { msg } from '../i18n/index.js';

// What a package on /extensions/ names in its package.json as crossbind.category, in groups and in the order the
// page takes them. A community package naming none of these goes under Other; one of ours must name one. Node reads
// this file too (scripts/site), so it holds no JSX.

export const CATEGORY_GROUPS = [
    {
        id: 'libraries',
        label: msg('Libraries'),
        categories: [
            { id: 'geo', label: msg('Geospatial') },
            { id: 'image', label: msg('Imaging') },
            { id: 'database', label: msg('Database') },
            { id: 'crypto', label: msg('Crypto and TLS') },
            { id: 'network', label: msg('Networking') },
            { id: 'text', label: msg('Text') },
            { id: 'compression', label: msg('Compression') },
        ],
    },
    {
        id: 'app',
        label: msg('App'),
        categories: [
            { id: 'system', label: msg('System') },
            { id: 'links', label: msg('Links, files and shortcuts') },
            { id: 'webview', label: msg('Page behavior') },
        ],
    },
    {
        id: 'services',
        label: msg('Services'),
        categories: [
            { id: 'advertising', label: msg('Advertising') },
            { id: 'analytics', label: msg('Analytics') },
            { id: 'attribution', label: msg('Attribution') },
            { id: 'authentication', label: msg('Authentication') },
            { id: 'backend', label: msg('Backend') },
            { id: 'communication', label: msg('Communication') },
            { id: 'maps', label: msg('Maps') },
            { id: 'monitoring', label: msg('Monitoring') },
            { id: 'payments', label: msg('Payments and subscriptions') },
        ],
    },
    {
        id: 'shipping',
        label: msg('Shipping'),
        categories: [
            { id: 'publishing', label: msg('Publishing') },
            { id: 'installers', label: msg('Installers and updates') },
        ],
    },
    {
        id: 'tools',
        label: msg('Tools'),
        categories: [
            { id: 'integrations', label: msg('Integrations') },
            { id: 'languages', label: msg('Languages') },
            { id: 'sources', label: msg('Package sources') },
        ],
    },
];

export const OTHER = { id: 'other', label: msg('Other') };

export const CATEGORIES = CATEGORY_GROUPS.flatMap((group) => group.categories.map((category) => ({ ...category, group: group.id })));

export const CATEGORY_IDS = CATEGORIES.map(({ id }) => id);

export const LIBRARY_CATEGORY_IDS = CATEGORIES.filter(({ group }) => group === 'libraries').map(({ id }) => id);

export const CATEGORY_LABELS = Object.fromEntries(CATEGORIES.map(({ id, label }) => [id, label]));

// The category a package.json names, or null where it names none of the list.
export const categoryOf = (manifest) => (CATEGORY_IDS.includes(manifest?.crossbind?.category) ? manifest.crossbind.category : null);
