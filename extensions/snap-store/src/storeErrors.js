// The errors an answer of the Store or Ubuntu One lists, which some calls give as { field: [text] }.
export const errorsIn = (body) => [body?.error_list, body?.['error-list'], body?.errors].find(Array.isArray) ?? [];
export const codesIn = (body) => errorsIn(body).map(({ code }) => code);
const textOf = (error) => (typeof error === 'string' ? error : error.message ?? Object.entries(error).map(([field, texts]) => `${field}: ${[].concat(texts).join(' ')}`).join('; '));
export const saidIn = (errors) => errors.map(textOf).join('; ');
