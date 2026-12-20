// A personal account and a free organization share the same limits.
import { both } from './library-checks.mjs';

const WORKSPACE = 'crossbind.cloud.workspace';

// page: signed in with a passkey, by GitHub, in a workspace it owns, its sign-in recent.
export async function workspaceChecks(page, { origin, check, inspect }) {
    await page.setViewportSize({ width: 1280, height: 900 });
    const send = (address, options = {}) => page.request.fetch(`${origin}/dashboard/api/${address}`, { ...options, headers: { origin, ...options.headers } });
    const open = async (workspace, address) => {
        await page.evaluate(([key, id]) => window.localStorage.setItem(key, id), [WORKSPACE, workspace]);
        await page.goto(`${origin}${address}`);
    };
    const { workspace } = await (await send('page/shell')).json();

    await open(workspace.id, '/usage');
    await page.waitForSelector('h1:has-text("Usage")');
    const meters = await page.locator('[role=meter]').count();
    const shown = await page.textContent('main');
    const sells = (text) => /\$\d|US\$|\bPro\b|\bScale\b|Upgrade|Paddle|Checkout/.test(text);
    check('Usage shows the day’s app limits and the build meters, each with a bar', meters >= 4, String(meters));
    check('Usage shows Free without prices or upgrades', shown.includes('Free plan') && !sells(shown), shown);
    check('Usage says how long build history is kept', shown.includes('Build history is kept for 1 day.'), shown);
    await both(page, inspect, 'usage');

    const { id: team } = await (await send('workspaces', { method: 'POST', data: { name: 'Free Studio' } })).json();
    await open(team, '/usage');
    await page.waitForSelector('h1:has-text("Usage")');
    check('a free organization sees the same meters and nothing to buy',
        await page.locator('[role=meter]').count() === meters && !sells(await page.textContent('main')));
    await both(page, inspect, 'usage-free-organization');
    await open(workspace.id, `/usage/${team}`);
    await page.waitForSelector('h1:has-text("Usage")');
    check('a direct usage link wins over the account selected in another tab', await page.textContent('details.workspace summary span') === 'Free Studio');
    await page.click('details.workspace summary');
    await page.click('.workspace button:has-text("Personal account")');
    await page.waitForURL(`${origin}/usage/${workspace.id}`);
    await page.waitForSelector('details.workspace summary span:has-text("Personal")');
    await page.goBack();
    await page.waitForSelector('details.workspace summary span:has-text("Free Studio")');
    check('account switch and back restore the right account', page.url() === `${origin}/usage/${team}`
        && await page.textContent('details.workspace summary span') === 'Free Studio');
    await page.goto(`${origin}/`);
    await page.waitForURL(`${origin}/new`);
    check('a new organization can start a project on Free', await page.waitForSelector('h1').then(() => true, () => false)
        && await page.textContent('details.workspace summary span') === 'Free Studio');
    await send(`workspaces/${team}`, { method: 'DELETE' });
    await open(workspace.id, '/');
}
