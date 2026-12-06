import { licensesAt } from './core.js';

// crossbind/licenses as a tool takes it with no integration of crossbind's, which points the page at the glue's base:
// Vite gives the base it serves the page from, and elsewhere the list is beside the page.
export const licenses = () => licensesAt(import.meta.env?.BASE_URL ?? './');
