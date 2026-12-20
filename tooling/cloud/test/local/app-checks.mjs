// An app from its first click to its deletion, in a real browser (run.mjs): what is on the screen is what is kept, shared
// and published, and nobody's edits are lost on the way.
import fs from 'node:fs';

const FIRST = 'Take five';
const isPolicy = (text) => /content security policy/i.test(text);

// The app itself, in the frame inside the snapshot host's frame; `nth` is the phone's place among the page's.
const inside = (page) => page.frameLocator('.phone iframe').first().frameLocator('iframe');
// The pointer at a place of the app. Playwright's own click misses it, as it leaves out the phone's scale in a frame that has
// a process of its own.
async function clickInside(page, selector) {
    const part = await inside(page).locator(selector).evaluate((node) => {
        const { x, y, width, height } = node.getBoundingClientRect();
        return { x: (x + width / 2) / innerWidth, y: (y + height / 2) / innerHeight };
    });
    const view = await page.locator('.phone iframe').first().boundingBox();
    await page.mouse.click(view.x + part.x * view.width, view.y + part.y * view.height);
}

// page: signed in, in a workspace with no project.
export async function appChecks(page, { origin, check, inspect }) {
    const refused = [];
    const failed = [];
    const listen = (message) => { if (isPolicy(message.text())) refused.push(message.text()); };
    // The app's own mistakes, which the checks make, are told here as well.
    const crash = (error) => { if (error.message !== 'missing is not defined') failed.push(error.message); };
    page.on('console', listen);
    page.on('pageerror', crash);
    const saved = (text) => page.waitForSelector(`.saved:has-text("${text}")`);
    const write = async (file, change) => {
        await page.click(`[data-tab="${file}"]`);
        const area = page.locator('.code-window textarea');
        await area.fill(change(await area.inputValue()));
    };
    const save = () => page.keyboard.press('ControlOrMeta+s');

    await page.goto(`${origin}/`);
    await page.waitForSelector('h1:has-text("Make your first project")');
    check('a workspace with no project opens at what makes the first one', new URL(page.url()).pathname === '/new');
    await page.click('.starters button:has-text("Take five")');
    await saved('Saved as r1');
    const address = page.url();
    const id = new URL(address).pathname.split('/')[2];
    await inside(page).locator('h1:has-text("Take five")').waitFor();
    check('a starter app is open and running after one click', /^\/p\/[\w-]{22}$/.test(new URL(address).pathname));

    await clickInside(page, 'button');
    await inside(page).locator('output:has-text("1 / 5")').waitFor();
    await write('index.html', (html) => html.replace('slow breaths', 'calm breaths'));
    await inside(page).locator('p:has-text("calm breaths")').waitFor();
    check('the phone follows the code as it is typed and keeps what the app stored',
        await inside(page).locator('output').textContent() === '1 / 5' && await page.isVisible('.saved:has-text("Unsaved edits")'));

    // F3 and F4: another page, then a reload.
    await page.click('.sections a:has-text("Versions")');
    await page.waitForSelector('.history-list');
    await page.reload();
    await page.waitForSelector('.history-list');
    await page.click('.sections a:has-text("Code")');
    const text = () => page.locator('.code-window textarea').inputValue();
    check('unsaved edits and the open app survive another page and a reload', (await text()).includes('calm breaths')
        && page.url() === address && await page.isVisible('.saved:has-text("Unsaved edits")'));

    // F1: what is shared is what is on the screen.
    await page.click('button:has-text("Share")');
    await page.waitForSelector('.share .qr');
    const link = await page.locator('.share .command pre').textContent();
    const visitor = await page.context().browser().newPage();
    await visitor.goto(link);
    await visitor.frameLocator('iframe').locator('p:has-text("calm breaths")').waitFor();
    check('Share saves first: its link opens what was on the screen', await page.isVisible('.share:has-text("Shows r2 for 15 more minutes")'));
    // The store's screenshots of what is shared: one at once, and one more of the screen the app was moved to.
    await visitor.goto(await page.getAttribute('.share a:has-text("Store screenshots")', 'href'));
    await visitor.waitForSelector('a[download]', { timeout: 9500 });
    await inspect('studio', visitor);
    const shot = await visitor.locator('section img').first().evaluate(async (image) => {
        await image.decode();
        const canvas = document.createElement('canvas');
        Object.assign(canvas, { width: 180, height: 320 });
        const context = canvas.getContext('2d');
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        const isDrawn = context.getImageData(0, 0, canvas.width, canvas.height).data.some((value, at) => at % 4 === 0 && value < 100);
        return isDrawn ? `${image.naturalWidth}x${image.naturalHeight}` : 'blank';
    });
    check('the store\'s first screenshot is taken at once, in portrait, of what the app shows', shot === '1080x1920', shot);
    await visitor.frameLocator('iframe').locator('button').click();
    await visitor.click('button:has-text("Capture screen")');
    await visitor.waitForSelector('section a:nth-child(2)', { timeout: 8000 });
    check('the screen the app was moved to is one more screenshot', await visitor.evaluate(() => new Set([...document.images].map((image) => image.src)).size === 2));
    await page.click('.share button:has-text("Turn off link")');
    await page.waitForSelector('.share:has-text("The link is off")');
    check('a link turned off opens for nobody', (await visitor.goto(link)).status() === 404);
    await visitor.close();
    await page.keyboard.press('Escape');
    await saved('Saved as r2');

    await write('main.js', (code) => `${code}\nmissing();`);
    await page.waitForSelector('.problem');
    check('a mistake in the app names its file and line', /^main\.js:\d+ ReferenceError: missing is not defined$/.test((await page.locator('.problem').textContent()).trim()));
    await write('main.js', (code) => code.replace('\nmissing();', ''));
    await page.waitForFunction(() => !document.querySelector('.problem'));
    check('edits taken back leave nothing to save', await page.isVisible('.saved:has-text("Saved as r2")'));

    // Another device or an assistant saves while this page has edits.
    const ask = (path, data) => page.request.post(`${origin}/dashboard/api/${path}`, { headers: { origin }, data });
    const { workspace } = await (await page.request.get(`${origin}/dashboard/api/page/project?project=${id}`)).json();
    const elsewhere = (base, files) => ask(`workspaces/${workspace.id}/studio/apply_changes`, { app: id, base, files });
    await write('style.css', (css) => `${css}\nh1 { color: crimson; }`);
    await elsewhere(2, { 'main.js': 'document.title = "elsewhere";' });
    await save();
    await page.waitForSelector('.conflict:has-text("r3 was saved by you while you were editing")');
    await page.click('.conflict button:has-text("Compare")');
    await page.waitForSelector('.changes .add:has-text("crimson")');
    check('a save that would write over another is held back and compared', await page.getAttribute('.actions button:has-text("Share")', 'aria-disabled') === 'true');
    await page.click('.conflict button:has-text("Keep mine")');
    await save();
    await saved('Saved as r4');
    const { files } = await (await page.request.get(`${origin}/dashboard/api/source/${id}/4`)).json();
    check('the edits kept are saved, over the other\'s in the files this person left alone', files['style.css'].includes('crimson') && files['main.js'] === 'document.title = "elsewhere";');

    await page.click('.sections a:has-text("Versions")');
    await page.click('.history-list a:has-text("r1")');
    await page.waitForSelector('.turbo-action:has-text("Restore r1")');
    await page.click('.turbo-action:has-text("Restore r1")');
    await saved('Saved as r5');
    check('an older version comes back as a new one', page.url() === address && (await text()).includes('slow breaths'));

    // An endless loop holds the app alone.
    await write('main.js', () => 'for (;;) {}');
    await page.waitForSelector('.stuck', { timeout: 15000 });
    await write('main.js', () => 'document.querySelector("h1").textContent = "Back";');
    await page.click('.stuck button');
    await inside(page).locator('h1:has-text("Back")').waitFor({ timeout: 20000 });
    check('an app that never answers is stopped, and runs again once it is mended', await page.evaluate(() => Object.keys(localStorage).every((key) => !key.startsWith('crossbind.cloud.runs.'))));
    // As a page that was held leaves it: closed without a word.
    await page.goto(`${origin}/login`);
    await page.evaluate((key) => localStorage.setItem(key, '1'), `crossbind.cloud.runs.${id}`);
    await page.goto(address);
    await page.waitForSelector('.stuck');
    await page.click('[data-tab="main.js"]');
    check('an app that held the browser waits to be asked for', (await text()).includes('"Back"'));
    await page.click('.stuck button');
    await inside(page).locator('h1:has-text("Back")').waitFor();

    // F2: publishing takes the edits with it.
    await page.click('.actions button:has-text("Publish")');
    await page.waitForSelector('.step.open .step-head:has-text("Store page")');
    check('Publish saves first and opens the app\'s Publish page', page.url() === `${address}/publish` && await page.isVisible('.saved:has-text("Saved as r6")'));

    await page.goto(`${address}/settings`);
    await page.fill('input[name=name]', 'Five breaths');
    await page.click('button:has-text("Rename")');
    await page.waitForSelector('h1:has-text("Five breaths")');
    const [file] = await Promise.all([page.waitForEvent('download'), page.click('button:has-text("Download")')]);
    const backup = fs.readFileSync(await file.path());
    const choose = (buffer) => page.setInputFiles('input[type=file]', { name: 'backup.json', mimeType: 'application/json', buffer });
    await choose(Buffer.from(backup.toString().replace('Back', 'Bent')));
    await page.waitForSelector('.failure:has-text("changed after it was made")');
    await choose(backup);
    await page.waitForSelector('[role=status]:has-text("Restored as r7")');
    check('a project is renamed, backed up and restored, and a bent backup is refused', file.suggestedFilename() === 'Take five-r6.json' || file.suggestedFilename() === 'Five breaths-r6.json');

    // A draft is its browser's: signing out asks before it goes.
    await page.goto(address);
    await saved('Saved as r7');
    await write('index.html', (html) => `${html}<i>draft</i>`);
    await page.click('.account summary');
    await page.click('.menu-panel button:has-text("Sign out")');
    await page.waitForSelector('dialog:has-text("Sign out without saving?")');
    await page.click('dialog button:has-text("Stay")');
    check('signing out with unsaved edits asks first', await page.isVisible('.saved:has-text("Unsaved edits")'));
    await page.goto(`${origin}/`);
    await page.waitForSelector('.tile:has-text("Five breaths"):has-text("Unsaved edits")');
    await inside(page).locator('h1:has-text("Back")').waitFor();
    check('the gallery runs the app and says it has unsaved edits', await page.locator('.cover iframe').first().evaluate((node) => node.inert));

    const size = page.viewportSize();
    await page.setViewportSize({ width: 375, height: 812 });
    for (const path of ['', '#code', '/versions', '/versions/1', '/settings']) {
        await page.goto(`${address}${path}`);
        await page.waitForSelector('.sections');
        const [width, ...small] = await page.evaluate(() => [document.documentElement.scrollWidth - innerWidth,
            ...[...document.querySelectorAll('main :is(a, button), .top :is(a, button, summary)')].filter((node) => node.checkVisibility() && !node.closest('.menu-panel'))
                .filter((node) => node.getBoundingClientRect().height < 40).map((node) => node.textContent)]);
        check(`the app's page fits a phone, its targets a finger: ${path || 'preview'}`, width <= 0 && small.length === 0, `${width} ${small}`);
    }
    check('the mobile settings tab shows which project section is open', await page.isVisible('.sections a[aria-current=page]:has-text("Settings")'));
    check('a phone has Share and Publish at the bottom', await page.locator('.actions').evaluate((node) => Math.round(node.getBoundingClientRect().bottom) === innerHeight));
    await page.setViewportSize(size);

    await page.goto(`${address}/settings`);
    await page.click('button:has-text("Delete…")');
    await page.click('dialog button:has-text("Delete project")');
    await page.waitForSelector('h1:has-text("Make your first project")');
    check('a deleted project is gone, its draft with it', (await page.request.get(`${origin}/dashboard/api/head/${id}`)).status() === 404
        && await page.evaluate(() => Object.keys(localStorage).every((key) => !key.startsWith('crossbind.cloud.draft.'))));
    check('the policy refused nothing and no script failed', refused.length === 0 && failed.length === 0, refused[0] ?? failed[0]);
    page.off('console', listen);
    page.off('pageerror', crash);
}
