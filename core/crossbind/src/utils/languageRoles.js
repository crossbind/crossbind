import rust from '../languages/rust/index.js';

// The steps of each language utils/languages.js marks: what an import of its scheme resolves to, and the names a file
// of it gives.
const roles = () => [rust];

export const roleOf = (language) => roles().find(({ name }) => name === language?.name) ?? null;
