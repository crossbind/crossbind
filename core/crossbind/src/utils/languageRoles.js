import { languages } from './languages.js';

// The steps of each language utils/languages.js marks: what an import of its scheme resolves to, and the names a file
// of it gives. Its own extension gives them in the same role as its marks.
export const roleOf = (language) => languages().find(({ name }) => name === language?.name) ?? null;
