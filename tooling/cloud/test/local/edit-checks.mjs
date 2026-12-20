// Edits against what can lose them, and the gallery against an app that never answers, in a real browser (run.mjs).
const DRAFT = 'crossbind.cloud.draft.';
const keysOf = (page, prefix) => page.evaluate((start) => Object.keys(localStorage).filter((key) => key.startsWith(start)), prefix);
const textOf = (page) => page.locator('.code-window textarea').inputValue();
const write = async (page, file, text) => {
    await page.click(`[data-tab="${file}"]`);
    await page.locator('.code-window textarea').fill(text);
};
const says = (page, text) => page.waitForSelector(`.saved:has-text("${text}")`);
const holds = async (page, file, text) => {
    await page.click(`[data-tab="${file}"]`);
    return page.waitForFunction((wanted) => document.querySelector('.code-window textarea').value === wanted, text).then(() => true, () => false);
};

async function apps(page, origin) {
    const send = (path, options) => page.request.fetch(`${origin}/dashboard/api/${path}`, { headers: { origin }, ...options });
    const { workspace } = await (await send('page/shell')).json();
    const studio = async (operation, data) => (await send(`workspaces/${workspace.id}/studio/${operation}`, { method: 'POST', data })).json();
    return {
        make: async (name, script) => {
            const { app } = await studio('create_app', { name });
            await studio('apply_changes', { app, base: 1, files: { 'index.html': `<h1>${name}</h1>`, 'main.js': script } });
            return app;
        },
        // With what the browser kept of them.
        remove: async (...ids) => {
            await page.goto(`${origin}/login`);
            await page.evaluate(() => Object.keys(localStorage).filter((key) => key.startsWith('crossbind.cloud.')).forEach((key) => localStorage.removeItem(key)));
            for (const id of ids) await send(`workspaces/${workspace.id}/projects/${id}`, { method: 'DELETE' });
        },
    };
}

// page: signed in.
export async function editChecks(page, { origin, check }) {
    const { make, remove } = await apps(page, origin);
    const save = (tab) => tab.keyboard.press('ControlOrMeta+s');

    const edited = await make('Two windows', '');
    const address = `${origin}/p/${edited}`;
    await page.goto(address);
    await says(page, 'Saved as r2');
    const other = await page.context().newPage();
    await other.goto(address);
    await says(other, 'Saved as r2');
    await write(page, 'main.js', '// one');
    await write(other, 'style.css', '/* two */');
    check('two windows of an app hold one draft', await holds(other, 'main.js', '// one') && await holds(page, 'style.css', '/* two */'));
    await page.reload();
    check('a reload brings both windows\' edits back', await holds(page, 'style.css', '/* two */') && await holds(page, 'main.js', '// one'));
    await save(page);
    await says(page, 'Saved as r3');
    await says(other, 'Saved as r3');
    check('a save in one window is the other\'s', await holds(other, 'main.js', '// one') && !await other.isVisible('.conflict'));
    await other.close();

    // The save went through, and the page could not be read after it.
    await page.route('**/dashboard/api/page/project*', (route) => route.abort());
    await write(page, 'main.js', '// three');
    await save(page);
    await says(page, 'Saved as r4').catch(() => {});
    check('what was saved stays on the screen where the page cannot be read again', await textOf(page) === '// three' && await page.isVisible('.saved:has-text("Saved as r4")'));
    await page.unroute('**/dashboard/api/page/project*');
    await write(page, 'main.js', '// four');
    await save(page);
    await says(page, 'Saved as r5').catch(() => {});
    check('the next save follows the one before it', await page.isVisible('.saved:has-text("Saved as r5")') && !await page.isVisible('.conflict'));

    // Typed back to what was there, while the change is on its way.
    const saves = '**/studio/apply_changes';
    let go;
    const gate = new Promise((resolve) => { go = resolve; });
    await page.route(saves, async (route) => { await gate; await route.continue(); });
    await write(page, 'main.js', '// five');
    await save(page);
    await says(page, 'Saving…');
    await write(page, 'main.js', '// four');
    go();
    await says(page, 'Unsaved edits').catch(() => {});
    check('what is typed while a save is on its way is kept', await textOf(page) === '// four' && await page.isVisible('.saved:has-text("Unsaved edits")'));
    await page.unroute(saves);

    // The account's own page signs out as well.
    const away = await page.context().browser().newContext({ storageState: await page.context().storageState() });
    const account = await away.newPage();
    await account.goto(`${origin}/login`);
    const asked = [];
    account.on('dialog', async (dialog) => {
        asked.push(dialog.message());
        await (asked.length === 1 ? dialog.dismiss() : dialog.accept());
    });
    const out = 'main form[action="/account/logout"] button';
    await account.click(out);
    const isHere = await account.isVisible(out) && (await keysOf(account, DRAFT)).length === 1;
    await account.click(out);
    await account.waitForSelector(out, { state: 'detached' });
    check('the account\'s page asks before it signs out with unsaved edits, and takes them', isHere && asked.length === 2 && (await keysOf(account, DRAFT)).length === 0, asked.join(' | '));
    await away.close();
    await remove(edited);
}

export async function galleryChecks(page, { origin, check }) {
    const { make, remove } = await apps(page, origin);
    // The last one saved is the gallery's first: one starts before the app that never answers, and one after.
    const after = await make('Sound one', '');
    const looping = await make('Looping', 'for (;;) {}');
    const before = await make('Sound two', '');
    const reads = [];
    const record = (request) => {
        const { pathname } = new URL(request.url());
        if (pathname.startsWith('/dashboard/api/')) reads.push(pathname.split('/')[3]);
    };
    page.on('request', record);
    await page.goto(`${origin}/`);
    const shows = (name) => page.frameLocator(`.tile:has-text("${name}") .phone iframe`).frameLocator('iframe').locator(`h1:has-text("${name}")`).waitFor({ timeout: 40_000 }).then(() => true, () => false);
    // Both are gone with the process that is held, then come back.
    await page.waitForFunction(() => Object.keys(localStorage).some((key) => key.startsWith('crossbind.cloud.runs.')) && !document.querySelector('.phone'));
    const isShown = [await shows('Sound one'), await shows('Sound two')];
    const marks = await keysOf(page, 'crossbind.cloud.runs.');
    check('an app that never answers takes no other of the gallery with it', isShown.every(Boolean) && marks.length === 1 && marks[0].endsWith(looping), `${isShown} ${marks.length}`);

    page.off('request', record);
    check('gallery reads visible apps in a single batch', reads.filter((name) => name === 'covers').length === 1 && !reads.includes('source'), reads.join(', '));
    await remove(looping, before, after);
}
