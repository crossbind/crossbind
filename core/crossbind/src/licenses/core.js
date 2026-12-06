// The licenses of what a page and the app it runs in carry, from the crossbind-licenses.json a build of the page writes
// beside crossbind's glue, at the base the page loads the glue from.
const FILE = 'crossbind-licenses.json';

export async function licensesAt(base) {
    const url = new URL(`${base || './'}${FILE}`, document.baseURI);
    const response = await fetch(url);
    // A dev server answers a file it lacks with the page.
    const list = response.ok ? await response.json().catch(() => null) : null;
    if (!Array.isArray(list)) {
        throw new Error(`crossbind: ${url} holds no license list: a build of the page writes it, and a dev server has none.`);
    }
    return list;
}
