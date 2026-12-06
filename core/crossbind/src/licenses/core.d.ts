import type { License } from './index.js';

/** For crossbind's integrations, which resolve crossbind/licenses to a module that calls it with the base the page loads crossbind's glue from: the components the page and its app carry, from the crossbind-licenses.json there. A page imports crossbind/licenses. */
export function licensesAt(base: string): Promise<License[]>;
