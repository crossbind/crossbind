// An app from its Publish page to a signed bundle, in a real browser (run.mjs). With the pinned kit (CROSSBIND_ANDROID_KIT)
// the bundle is signed, and an update after it; the kit built from signing-kit/scripts/android has no shell and stops before signing.
import fs from 'node:fs';
import path from 'node:path';
import { strFromU8, unzipSync } from 'fflate';

const NAME = 'Count breaths';
const APP_ID = 'com.example.countbreaths';
const NOTES = 'Count your breaths.';
const PNG_WIDTH = 16;

const widthOf = (png) => Buffer.from(png).readUInt32BE(PNG_WIDTH);

// The signing page, from the key's backup to the bundle.
async function sign(page, { key, recovery, output }) {
    await page.setInputFiles('#key', { name: 'upload.p12', mimeType: 'application/octet-stream', buffer: key });
    await page.fill('#recovery', recovery);
    await page.click('#sign');
    const [bundle] = await Promise.all([page.waitForEvent('download'), page.click('#downloads a')]);
    await bundle.saveAs(output);
    return bundle.suggestedFilename();
}

// page: signed in with a passkey, in a workspace it owns.
export async function publishChecks(page, { origin, check, kit, isRealKit, folder, inspect }) {
    await page.setViewportSize({ width: 1280, height: 900 });
    const send = (address, options) => page.request.fetch(`${origin}/dashboard/api/${address}`, { headers: { origin }, ...options });
    const { workspace } = await (await send('page/shell')).json();
    const studio = async (operation, data) => (await send(`workspaces/${workspace.id}/studio/${operation}`, { method: 'POST', data })).json();
    const { app } = await studio('create_app', { name: NAME });
    const kitRoute = '**/handoff/*/kit.js';
    await page.route(kitRoute, (route) => route.fulfill({ body: Buffer.from(kit), contentType: 'application/javascript' }));
    const open = (title) => page.waitForSelector(`.step.open .step-head:has-text("${title}")`);

    await page.goto(`${origin}/p/${app}`);
    await page.click('.actions button:has-text("Publish")');
    await open('Store page');
    check('Publish opens its own page at the store page', new URL(page.url()).pathname === `/p/${app}/publish`);

    await page.fill('.store-form [name=short]', 'Five slow breaths, counted.');
    await page.fill('.store-form [name=notes]', NOTES);
    await page.fill('.store-form [name=mark]', 'BR');
    let asked = false;
    page.once('dialog', (dialog) => {
        asked = dialog.message().includes('store page');
        return dialog.dismiss();
    });
    await page.click('.sections a:first-child');
    check('canceling navigation keeps the store edits', asked && await page.inputValue('.store-form [name=notes]') === NOTES);
    await page.click('.step-head:has-text("Sign and download")');
    check('signing waits for store edits', await page.isVisible('.step.open p:has-text("Save or discard")'));
    await page.click('.step-head:has-text("Store page")');
    check('the store card shows what is typed', (await page.textContent('.store-card')).includes('Five slow breaths, counted.')
        && await page.textContent('.store-card .mark') === 'BR');
    await page.click('.store-form button[type=submit]');
    await open('App ID');
    check('the store page is saved with the app, and the app ID opens next, with the focus',
        await page.isVisible('.saved:has-text("Saved as r2")') && await page.evaluate(() => document.activeElement.matches('.step.open .step-head')));

    const suggested = await page.inputValue('[aria-label="App ID"]');
    check('the app ID is suggested from the owner and the app', /^com\.([a-z][a-z0-9]*\.)?countbreaths$/.test(suggested), suggested);
    await page.fill('[aria-label="App ID"]', 'com.example.1count');
    check('an ID Android refuses is said as it is typed', await page.isVisible('.failure:has-text("Two or more words")')
        && await page.getAttribute('.step.open button[type=submit]', 'aria-disabled') === 'true');
    await page.fill('[aria-label="App ID"]', APP_ID);
    await page.click('button:has-text("Choose this ID")');
    await open('Signing key');
    check('with no key yet, Publish says the signing page makes one and saves its backup', await page.isVisible('.step.open p:has-text("in the same click")'));
    await page.click('.step.open button:has-text("Continue")');
    await open('Sign and download r2');
    for (const theme of ['', '-other']) {
        await inspect(`publish${theme}`);
        await page.setViewportSize({ width: 375, height: 812 });
        await inspect(`publish-phone${theme}`);
        check('Publish keeps the signing button clear on mobile', !await page.isVisible('.actions') && await page.isVisible('.step.open button.primary'));
        await page.setViewportSize({ width: 1280, height: 900 });
        await page.click('[data-theme-toggle]');
    }

    for (const width of [320, 375, 760, 1280]) {
        await page.setViewportSize({ width, height: 812 });
        const fits = await page.evaluate(() => {
            const links = [...document.querySelectorAll('.sections a')];
            return links.every((node) => node.offsetTop === links[0].offsetTop && node.offsetHeight >= 44 && parseFloat(getComputedStyle(node).paddingLeft) > 0)
                && document.querySelector('.sections [aria-current=page]').textContent === 'Publish' && document.documentElement.scrollWidth <= innerWidth;
        });
        check(`Publish navigation fits one row and identifies the current page at ${width}px`, fits);
    }
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.click('button:has-text("Sign r2")');
    await page.waitForURL('**/handoff/**');
    await page.click('#approve');
    await page.waitForSelector('#keys:visible');
    const network = [];
    const listen = (request) => network.push(request.url());
    page.on('request', listen);
    const [archive] = await Promise.all([page.waitForEvent('download'), page.click('#materials a')]);
    const assets = unzipSync(fs.readFileSync(await archive.path()));
    check('the store ZIP has the icon, the graphic and the notes typed on Publish', strFromU8(assets['release-notes.txt']) === NOTES
        && widthOf(assets['icon.png']) === 512 && widthOf(assets['feature.png']) === 1024 && strFromU8(assets['revision.json']).includes(APP_ID));
    const [backup] = await Promise.all([page.waitForEvent('download'), page.click('#create')]);
    const recovery = await page.textContent('#backup code');
    check('one click makes the key and saves its backup', recovery.length === 32 && backup.suggestedFilename() === `${APP_ID}.p12`);
    const key = fs.readFileSync(await backup.path());
    if (isRealKit) {
        const output = path.join(folder, 'local-test.aab');
        const name = await sign(page, { key, recovery, output });
        const contents = unzipSync(fs.readFileSync(output));
        const icons = Object.keys(contents).filter((entry) => entry.endsWith('ic_launcher_foreground.png'));
        check('a signed bundle of r2 under the chosen ID, with every launcher density and the splash screen', name === `${APP_ID}-2.aab`
            && icons.length === 5 && icons.every((entry) => contents[entry].length > 800)
            && strFromU8(contents['base/assets/app/page/index.html']).includes('data:image/png'));
    }
    check('no network traffic while handling signing keys', network.length === 0, network.join(' '));
    page.off('request', listen);

    await page.click('a:has-text("Back to Publish")');
    await open(isRealKit ? 'Upload in Play Console' : 'Sign and download r2');
    const keySummary = isRealKit ? 'This browser has signed it' : 'Use the original key for updates';
    check('Publish distinguishes a signing approval from a local signing key', await page.isVisible(`.step.done:has-text("${keySummary}")`)
        && await page.isVisible(isRealKit ? '.step.done:has-text("r2 signed on this device")' : '.step.open:has-text("r2 was approved for signing")'));
    await page.click('.step-head:has-text("App ID")');
    check('once a bundle is approved, the app ID is fixed', await page.isVisible('.step.open p:has-text("Locked after approval")') && !await page.isVisible('[aria-label="App ID"]'));

    if (isRealKit) {
        await studio('apply_changes', { app, base: 2, files: { 'main.js': 'document.title = "Count breaths";' } });
        await page.goto(`${origin}/p/${app}/publish`);
        await open('Sign and download r3');
        await page.click('button:has-text("Sign r3")');
        await page.waitForURL('**/handoff/**');
        await page.click('#approve');
        await page.waitForSelector('#keys:visible');
        check('an update asks for the key of the first release', !await page.isVisible('#create'));
        const name = await sign(page, { key, recovery, output: path.join(folder, 'update-test.aab') });
        check('the update signs a higher version under the same ID', name === `${APP_ID}-3.aab`);
    }
    await page.unroute(kitRoute);
    await page.goto(`${origin}/login`);
    await page.evaluate((pin) => Object.keys(localStorage).filter((key) => key.startsWith('crossbind.cloud.') || key === pin)
        .forEach((key) => localStorage.removeItem(key)), `crossbind.upload.${APP_ID}`);
    await send(`workspaces/${workspace.id}/projects/${app}`, { method: 'DELETE' });
}
