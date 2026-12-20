// The panel in a real browser (run.mjs): its addresses, its policy, and its header on a screen and on a phone.
import { pathTo } from '../../panel/src/routes.js';

const PARAMS = { project: 'made-up', version: '1', build: 'made-up' };
const ADDRESSES = ['projects', 'new', 'project', 'versions', 'version', 'publish', 'builds', 'build', 'previews', 'ci', 'projectSettings', 'usage', 'members', 'settings'];
const PANEL_POLICY = "default-src 'none'; connect-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'";
// The one page it frames: the snapshot host's, which is this machine's other name here.
const frameOf = (origin) => `; frame-src ${origin.replace('localhost', '127.0.0.1')}/app-frame`;
const isPolicy = (text) => /content security policy/i.test(text);

// page: signed in, on any address.
export async function panelChecks(page, { origin, check }) {
    const refused = [];
    const listen = (message) => { if (isPolicy(message.text())) refused.push(message.text()); };
    page.on('console', listen);

    const request = (path, options) => page.request.fetch(`${origin}/dashboard/api/${path}`, { headers: { origin }, ...options });
    const { workspace, self } = await (await request('page/shell')).json();
    const made = await request(`workspaces/${workspace.id}/studio/create_app`, { method: 'POST', data: { name: 'Panel checks' } });
    const { app } = await made.json();

    const answers = await Promise.all(ADDRESSES.map(async (name) => (await page.request.get(origin + pathTo(name, PARAMS))).status()));
    const unknown = await page.request.get(`${origin}/p/made-up/no-such-page`);
    const opened = await page.goto(`${origin}/`);
    await page.waitForSelector('h1:has-text("Projects")');
    check('the account name sits beside the avatar and the header and account menu omit Docs',
        await page.textContent('.account summary .avatar + .account-name') === self.name
        && await page.locator('.top a:has-text("Docs")').count() === 0);
    check('the panel links the shared Cloud favicon', await page.locator('head link[rel="icon"][href="/ui/favicon.svg"][type="image/svg+xml"]').count() === 1);
    check('every address of the panel answers, and no other', answers.every((status) => status === 200) && unknown.status() === 404, answers.join(' '));
    check('the panel\'s policy allows its own files and the frame an app runs in', opened.headers()['content-security-policy'] === PANEL_POLICY + frameOf(origin));

    await page.reload();
    await page.waitForSelector('h1:has-text("Projects")');
    const chevron = await page.locator('.workspace summary svg').evaluate((node) => getComputedStyle(node).transitionProperty);
    check('styles set through the DOM pass the policy, and nothing was refused', chevron === 'transform' && refused.length === 0, refused[0] ?? chevron);

    const themeOf = () => page.evaluate(() => document.documentElement.dataset.theme);
    const before = await themeOf();
    await page.click('[data-theme-toggle]');
    await page.waitForFunction(() => getComputedStyle(document.querySelector('.primary')).backgroundColor === getComputedStyle(document.body).color);
    const after = await themeOf();
    check('the header switches the theme, the buttons with it', before !== after && await page.getAttribute('[data-theme-toggle]', 'aria-pressed') === String(after === 'dark'));

    await page.locator('.workspace summary').focus();
    await page.keyboard.press('Enter');
    const isOpen = await page.isVisible('.workspace .menu-panel');
    await page.keyboard.press('Escape');
    check('the keyboard opens a menu and closes it', isOpen && !await page.isVisible('.workspace .menu-panel')
        && await page.locator('.workspace summary').evaluate((node) => node === document.activeElement));

    await page.goto(`${origin}/p/made-up/no-such-page`);
    await page.waitForSelector('h1:has-text("This page is not here")');
    await page.click('main a:has-text("Go to Projects")');
    await page.waitForSelector('h1:has-text("Projects")');
    // The focus moves once the page is drawn.
    const follows = await page.waitForFunction(() => document.activeElement.textContent === 'Projects' && document.title === 'Projects · crossbind Cloud').then(() => true, () => false);
    check('an unknown address leads back, and the focus follows to the new title', follows && new URL(page.url()).pathname === '/');

    // One read a page, the section lit at the click, a page that did not load loaded at Try again, and an answer to a page
    // left behind drawn over nothing.
    const reads = (name) => (url) => url.pathname === `/dashboard/api/page/${name}`;
    // Let the gallery from the previous check finish. Observe fetches without intercepting or delaying previews.
    const preview = '.tile .phone iframe[title="Panel checks"]';
    await page.waitForSelector(preview);
    const requests = [];
    const record = (request) => {
        const { pathname } = new URL(request.url());
        if (pathname.startsWith('/dashboard/api/')) requests.push(pathname.split('/')[3]);
    };
    page.on('request', record);
    const counts = [];
    for (const name of ['Usage', 'Members', 'Settings', 'Projects']) {
        requests.length = 0;
        await page.click(`.top nav a:has-text("${name}")`);
        await page.waitForSelector(`h1:has-text("${name}")`);
        if (name === 'Projects') await page.waitForSelector(preview);
        counts.push(requests.join('+'));
    }
    page.off('request', record);
    check('one request per section plus one visible preview batch for Projects', counts.join(',') === 'page,page,page,page+covers', counts.join(' '));

    let release;
    const held = new Promise((resolve) => { release = resolve; });
    const hold = async (route) => {
        await held;
        await route.continue().catch(() => {});
    };
    await page.route(reads('usage'), hold);
    await page.click('.top nav a:has-text("Usage")');
    const isLit = await page.waitForSelector('.top nav a[aria-current]:has-text("Usage")', { timeout: 2000 }).then(() => true, () => false);
    await page.click('.top nav a:has-text("Members")');
    await page.waitForSelector('h1:has-text("Members")');
    release();
    await page.unroute(reads('usage'), hold);
    check('a section is lit at the click, and the page left before its answer draws nothing over the next', isLit
        && await page.isVisible('h1:has-text("Members")') && await page.isVisible('.top nav a[aria-current]:has-text("Members")'));

    await page.route(reads('settings'), (route) => route.abort(), { times: 1 });
    await page.click('.top nav a:has-text("Settings")');
    await page.click('button:has-text("Try again")');
    check('a page that did not load loads at Try again', await page.waitForSelector('h1:has-text("Settings")').then(() => true, () => false));
    await page.click('.top nav a:has-text("Projects")');
    await page.waitForSelector('h1:has-text("Projects")');

    const width = page.viewportSize();
    for (const size of [1440, 1121, 1024, 800, 620, 375, 320].map((width) => ({ width, height: 850 }))) {
        await page.setViewportSize(size);
        const fits = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth
            && document.querySelector('.account-name').getBoundingClientRect().width > 0
            && [...document.querySelectorAll('.top nav a')].every((link) => {
                const { paddingLeft, paddingRight } = getComputedStyle(link);
                const rect = link.getBoundingClientRect();
                return rect.right <= innerWidth && parseFloat(paddingLeft) > 0 && parseFloat(paddingRight) > 0
                    && rect.height >= (innerWidth <= 1120 ? 44 : 40) && link.scrollWidth <= link.clientWidth;
            }));
        check(`the panel and its four sections fit ${size.width} px`, fits);
    }
    await page.setViewportSize({ width: 320, height: 740 });
    const longTeamFits = await page.evaluate(() => {
        const team = document.querySelector('.workspace summary span');
        const label = team.textContent;
        team.textContent = 'A'.repeat(64);
        const account = document.querySelector('details.account');
        const name = account.querySelector('.account-name');
        const saved = name.textContent;
        name.textContent = 'Ada Yılmaz '.repeat(6);
        account.open = true;
        const avatar = account.getBoundingClientRect();
        const menu = account.querySelector('.menu-panel').getBoundingClientRect();
        account.open = false;
        const fits = avatar.top < team.getBoundingClientRect().bottom && menu.left >= 0 && menu.right <= innerWidth
            && avatar.right <= innerWidth && name.clientWidth > 0 && name.scrollWidth > name.clientWidth && team.clientWidth > 0;
        name.textContent = saved;
        team.textContent = label;
        return fits;
    });
    check('long account and team names keep both labels and the account menu on screen', longTeamFits);
    await page.setViewportSize(width);

    const blocked = await page.context().newPage();
    await blocked.addInitScript(() => {
        for (const name of ['localStorage', 'sessionStorage']) {
            Object.defineProperty(window, name, { get() { throw new DOMException('Blocked', 'SecurityError'); } });
        }
    });
    await blocked.goto(origin + '/');
    check('the panel opens without browser storage', await blocked.waitForSelector('h1:has-text("Projects")').then(() => true, () => false));
    await blocked.close();
    await request(`workspaces/${workspace.id}/projects/${app}`, { method: 'DELETE' });
    page.off('console', listen);
}
