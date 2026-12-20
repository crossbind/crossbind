// A library's pages in a real browser (run.mjs): its builds, a failed one's first error on the page itself, a build from
// a file, its CI access with a GitHub Actions key made from the repository's address and an API key that builds, and its
// previews. The stand-in compiler (worker.js) fails a source with an #error in it.
import fs from 'node:fs';

const NAME = 'Geometry';
const GOOD = { files: { 'main.js': 'export default 1;', 'native/geo.h': 'int add(int, int);' } };
const BROKEN = { files: { 'main.js': 'export default 1;', 'native/geo.h': 'int add(int, int);\n#error unknown type name Point' } };
const FIRST_ERROR = 'native/geo.h:2:2: error: unknown type name Point';

// The page in both themes, as wide as a desk and as a phone, the theme as it was after.
export async function both(page, inspect, name) {
    for (const theme of ['', '-other']) {
        await inspect(`${name}${theme}`);
        await page.setViewportSize({ width: 375, height: 812 });
        await inspect(`${name}-phone${theme}`);
        await page.setViewportSize({ width: 1280, height: 900 });
        await page.click('[data-theme-toggle]');
    }
}

// page: signed in with a passkey, in a workspace it owns.
export async function libraryChecks(page, { origin, check, inspect }) {
    await page.setViewportSize({ width: 1280, height: 900 });
    const send = (address, options = {}) => page.request.fetch(`${origin}/dashboard/api/${address}`, { ...options, headers: { origin, ...options.headers } });
    const { workspace } = await (await send('page/shell')).json();
    const { id } = await (await send(`workspaces/${workspace.id}/projects`, { method: 'POST', data: { name: NAME } })).json();
    const path = `workspaces/${workspace.id}/projects/${id}`;
    const build = (source, key) => send(`${path}/builds`, { method: 'POST', data: source, headers: { 'idempotency-key': key } });
    const items = () => page.locator('.history-list li').count();

    await page.goto(`${origin}/p/${id}`);
    await page.waitForSelector('h2:has-text("Send the first build")');
    check('a library without builds says how to send its first', await page.isVisible(`.command pre:has-text("cloud compile project.json -w ${workspace.id} -p ${id}")`));
    await page.goto(`${origin}/p/${id}/versions`);
    await page.waitForURL(`**/p/${id}`);
    check('an app\'s address on a library opens the library', await page.isVisible('h2:has-text("Send the first build")'));

    await build(GOOD, 'library-0001');
    await build(BROKEN, 'library-0002');
    await page.goto(`${origin}/p/${id}`);
    await page.waitForSelector('.log.first-error');
    const first = await page.textContent('.log.first-error');
    check('a failed build\'s first error is on its page, without a download', first.startsWith(FIRST_ERROR), first.split('\n')[0]);
    check('the newest build is open: failed, by you', await page.isVisible('.history-list [aria-current]:has-text("Failed"):has-text("by you")')
        && await page.isVisible('.saved.failure:has-text("Last build failed")'));
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write'], { origin });
    await page.click('.turbo-action:has-text("Copy for your assistant")');
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    check('Copy for your assistant names the build and leads with its error', copied.startsWith(`The crossbind Cloud build`) && copied.includes(NAME)
        && copied.indexOf(FIRST_ERROR) < copied.indexOf('compiling') && !copied.includes('\u001b'), copied.split('\n')[0]);
    await both(page, inspect, 'library');
    await page.click('[role=tab]:has-text("log")');
    check('the whole log is one tab away, without its colour codes', (await page.textContent('.log')).startsWith('compiling native/geo.h'));

    await page.click('.history-list a:has-text("Built")');
    await page.waitForURL(`**/p/${id}/builds/*`);
    const [result] = await Promise.all([page.waitForEvent('download'), page.click('a.turbo-action:has-text("Download result")')]);
    check('a build\'s result downloads from its page', JSON.parse(fs.readFileSync(await result.path())).wasm === 'AGFzbQEAAAA=');
    await page.setInputFiles('.from-file input[type=file]', { name: 'project.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(GOOD)) });
    await page.waitForFunction(() => document.querySelectorAll('.history-list li').length === 3);
    check('a JSON file sent from the page builds', await items() === 3);

    await page.click('.sections a:has-text("CI access")');
    await page.fill('[name=repository]', 'https://github.com/Org/Tools');
    await page.click('button:has-text("Trust this workflow")');
    await page.waitForSelector('.command pre:has-text("CROSSBIND_OIDC_GRANT")');
    const yaml = await page.textContent('.command pre');
    check('GitHub Actions is trusted from the repository\'s address, with the settings to paste', yaml.includes('id-token: write')
        && yaml.includes(`CROSSBIND_PROJECT: ${id}`) && yaml.includes(`CROSSBIND_CLOUD_URL: ${origin}`));
    await inspect('library-ci-made');
    await page.click('button:has-text("Done")');
    // The list is read again after the key is shown, so the row may come a moment after Done.
    check('the key names the repository as GitHub writes it', await page.waitForSelector('.items li:has-text("github-actions"):has-text("org/tools, build.yml on main")', { timeout: 5000 })
        .then(() => true, () => false));
    await page.click('label.choice:has-text("API key")');
    await page.click('button:has-text("Create key")');
    await page.waitForSelector('h2:has-text("Copy the key now")');
    const key = await page.textContent('.command pre');
    const made = await page.request.fetch(`${origin}/v1/${path}/builds`, {
        method: 'POST', data: GOOD, headers: { authorization: `Bearer ${key}`, 'idempotency-key': 'library-0004' },
    });
    check('an API key made on the page builds', key.startsWith('cbk_') && made.status() === 201, String(made.status()));
    await page.click('button:has-text("Done")');
    await both(page, inspect, 'library-ci');
    await page.click('.sections a:has-text("Builds")');
    await page.waitForSelector('.history-list li:first-child:has-text("with key ci")');
    check('a build a key sent says which key', true);
    await page.click('.sections a:has-text("CI access")');
    await page.click('.items li:has-text("ci") button:has-text("Revoke")');
    await page.click('dialog button:has-text("Revoke key")');
    await page.waitForSelector('dialog', { state: 'detached' });
    const after = await page.request.fetch(`${origin}/v1/${path}/builds`, { headers: { authorization: `Bearer ${key}` } });
    check('a revoked key stops at once', after.status() === 401 && !await page.isVisible('.items li:has-text("with key")'), String(after.status()));
    await page.click('label.choice:has-text("API key")');
    await page.fill('.key-form input[name=label]', 'reader');
    await page.click('label.choice:has(input[value=read])');
    await page.click('button:has-text("Create key")');
    await page.waitForSelector('h2:has-text("Copy the key now")');
    const reader = await page.textContent('.command pre');
    const listed = await page.request.post(`${origin}/mcp`, {
        headers: { authorization: `Bearer ${reader}`, accept: 'application/json, text/event-stream' },
        data: { jsonrpc: '2.0', id: 1, method: 'tools/list' },
    });
    const tools = (await listed.json()).result.tools.map((tool) => tool.name);
    check('a key that only reads sees builds over MCP and cannot start one', tools.includes('get_build') && !tools.includes('compile'), tools.join(' '));
    await page.click('button:has-text("Done")');

    await page.click('.sections a:has-text("Previews")');
    await page.waitForSelector('h2:has-text("Shared with members")');
    check('Previews says what is shared and how to share a web build', await page.isVisible('p:has-text("Nothing is shared yet.")')
        && await page.isVisible(`.command pre:has-text("cloud upload dist -w ${workspace.id} -p ${id}")`));

    await page.setViewportSize({ width: 375, height: 812 });
    await page.click('.sections a:has-text("Builds")');
    await page.waitForSelector('.history-list');
    check('on a phone the builds come first, the log after a tap', await page.isVisible('.history-list') && !await page.isVisible('.build-view'));
    await page.click('.history-list a:has-text("Failed")');
    await page.waitForSelector('.build-view .log');
    check('a tapped build fills the phone with its log', !await page.isVisible('.history-list'));
    await inspect('library-phone');
    await send(`${path}`, { method: 'DELETE' });
}
