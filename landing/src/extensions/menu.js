import { EXTENSIONS_URL } from '../data.js';
import { msg, plural } from '../i18n/index.js';
import { PORTS } from '../ports/catalog.js';
import { CATEGORY_GROUPS } from './categories.js';

// The header's Extensions menu: the catalog's four groups (categories.js), each opening its part of /extensions/ with a
// line of what it holds. The libraries' line names three of the catalog's libraries and counts the rest; the tools'
// names three extensions of the Tools group (test/extensions-page.test.mjs).
export const FEATURED_LIBRARIES = ['gdal', 'sqlite3', 'openssl'];
export const FEATURED_TOOLS = [
    { id: 'vite', name: 'Vite' },
    { id: 'rust', name: 'Rust' },
    { id: 'conan', name: 'Conan' },
];

export const MORE_LIBRARIES = plural('{names} and one more', '{names} and {count} more');
export const MORE_TOOLS = msg('{names} and more');

const LINES = {
    app: msg('Menus, dialogs, clipboard and deep links'),
    shipping: msg('Installers, updates and app stores'),
};

export const featuredLibraryNames = () => FEATURED_LIBRARIES.map((family) => PORTS.find((port) => port.family === family).name);
export const OTHER_LIBRARY_COUNT = PORTS.length - FEATURED_LIBRARIES.length;

export const EXTENSION_GROUP_LINKS = CATEGORY_GROUPS.map((group) => ({
    id: group.id,
    label: group.label,
    line: LINES[group.id] ?? null,
    href: `${EXTENSIONS_URL}#${group.id}`,
}));
