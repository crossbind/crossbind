// Members: a team made from the workspace menu, an invitation by email that a new person signs up from and comes back to,
// a link shown once, a role changed, a member removed, a member who leaves, and an invitation that has ended. Settings: the
// team's activity by name for its owner alone, and the team deleted by its name.
import { both } from './library-checks.mjs';

const WORKSPACE = 'crossbind.cloud.workspace';
const ADA = 'ada@example.test';
const LINK = /https?:\/\/[^\s]+\/join#[\w-]+/;

// The header names the workspace once its page has come.
const isIn = (page, name) => page.waitForFunction((text) => document.querySelector('details.workspace summary span')?.textContent === text, name)
    .then(() => true, () => false);

// page: signed in by GitHub in its own workspace, its sign-in recent.
export async function memberChecks(page, { origin, check, inspect }) {
    const standin = async (address, method = 'GET') => page.request.fetch(`${origin}/__standin/${address}`, { method });
    const { workspace: personal } = await (await page.request.get(`${origin}/dashboard/api/page/shell`, { headers: { origin } })).json();
    await page.evaluate(([key, id]) => window.localStorage.setItem(key, id), [WORKSPACE, personal.id]);
    await page.goto(`${origin}/members`);
    await page.waitForSelector('h1:has-text("Members")');
    check('a personal workspace’s Members is its owner alone, with the way to a team', await page.isVisible('h2:has-text("Work with others")')
        && await page.isVisible('main button:has-text("New organization")'));

    await page.click('details.workspace summary');
    await page.click('.menu-panel button.make');
    await page.fill('dialog[open] input[name=name]', 'Crew');
    await page.click('dialog[open] button:has-text("Create organization")');
    await page.waitForSelector('input[name=email]');
    check('creating from the account menu closes the dialog', !await page.isVisible('dialog[open]'));
    check('new organizations open Members on Free', await isIn(page, 'Crew') && page.url() === `${origin}/members`);
    const team = await page.evaluate((key) => window.localStorage.getItem(key), WORKSPACE);
    check('usage link identifies the new organization', await page.getAttribute('.top nav a:has-text("Usage")', 'href') === `/usage/${team}`);
    await page.fill('input[name=email]', ADA);
    await page.click('button:has-text("Send invitation")');
    const sent = await (await page.waitForSelector('p[role=status]:not(:empty)')).textContent();
    const { mail } = await (await standin('mail')).json();
    const mailed = mail.text.match(LINK)?.[0];
    check('an invitation by email goes to that address alone, its link in it, and waits under Pending', sent === `Invitation sent to ${ADA}.`
        && mail.to === ADA && mail.subject === 'Join Crew on crossbind Cloud' && Boolean(mailed)
        && await page.isVisible(`.row:has(h2:has-text("Pending")) li:has-text("${ADA}")`), `${sent} ${mail.to} ${mail.subject}`);

    const invite = 'form:has(button:has-text("Send invitation"))';
    check('its owner may invite an admin', await page.isVisible(`${invite} label.choice:has-text("Admin")`));
    await page.click(`${invite} label.choice:has-text("Viewer")`);
    await page.click('button:has-text("Make a link instead")');
    const link = await (await page.waitForSelector('pre[aria-label="Invitation link"]')).textContent();
    await page.click('button:has-text("Done")');
    check('Make a link shows the link once, and then not again', LINK.test(link) && !await page.isVisible('pre[aria-label="Invitation link"]'), link);
    await page.goto(link);
    check('a link opened by one already in the team says so, and leaves it for another', await page.waitForSelector('h1:has-text("You are in Crew already")')
        .then(() => true, () => false) && !await page.isVisible('button:has-text("Join")'));
    await page.goto(`${origin}/members`);
    await page.click('button:has-text("Make a link instead")');
    await page.click('button:has-text("Done")');
    const pending = '.row:has(h2:has-text("Pending")) li';
    await page.locator(pending).filter({ hasText: 'Link' }).first().locator('button:has-text("Revoke")').click();
    await page.waitForSelector('p[role=status]:has-text("Invitation revoked.")');
    check('a revoked invitation leaves Pending', await page.locator(pending).count() === 2);

    // A new person opens the email's link signed out, signs up with that address, and comes back to the invitation.
    const other = await page.context().browser().newContext();
    const ada = await other.newPage();
    ada.setDefaultTimeout(10000);
    await ada.goto(mailed);
    await ada.fill('[data-auth] input[name=email]', ADA);
    await ada.click('[data-auth] button[type=submit]');
    await ada.waitForSelector('[data-auth] input[name=code]:enabled');
    await ada.fill('[data-auth] input[name=code]', (await (await standin('mail')).json()).mailCode);
    await ada.click('[data-auth] button[type=submit]');
    await ada.waitForSelector('.question');
    await ada.click('button:has-text("Make a new account")');
    await ada.waitForSelector('h1:has-text("Join Crew")');
    const said = await ada.textContent('section.blank p');
    check('a new person signs up from the invitation and lands on it: the team, who sent it, the role and the address', /invited you as a developer\. It was sent to /.test(said) && said.includes(ADA)
        && !(await ada.evaluate(() => window.location.hash)), said);
    await inspect('join', ada);
    await ada.click('button.primary:has-text("Join")');
    await ada.waitForURL(`${origin}/`);
    check('Join opens the team’s projects', await isIn(ada, 'Crew'));

    await page.goto(`${origin}/members`);
    const row = `.people li:has-text("${ADA}")`;
    check('the team sees the new member with its role and the address its invitation went to', (await page.textContent(row)).includes(`Developer · joined by the invitation sent to ${ADA}`));
    await page.click(`${row} button:has-text("Change role")`);
    await page.click('dialog[open] label.choice:has-text("Viewer")');
    await page.click('dialog[open] button:has-text("Save role")');
    await page.waitForSelector('dialog[open]', { state: 'detached' });
    check('its owner changes a member’s role in place', (await page.textContent(row)).includes('Viewer'));
    await both(page, inspect, 'members');

    await ada.goto(`${origin}/members`);
    await ada.waitForSelector('h1:has-text("Members")');
    check('a viewer sees the team and itself in it, can leave, and invites no one', await ada.isVisible('.people .you')
        && await ada.isVisible('button:has-text("Leave organization")') && !await ada.isVisible('button:has-text("Send invitation")'));
    await inspect('members-viewer', ada);
    await ada.goto(`${origin}/settings`);
    await ada.waitForSelector('h2:has-text("Connected assistants")');
    check('a viewer’s Settings has its own assistants, and no activity or deleting', !await ada.isVisible('h2:has-text("Activity")')
        && !await ada.isVisible('h2:has-text("Delete organization")') && await ada.isVisible('p:has-text("None.")'));

    await page.goto(`${origin}/settings`);
    const told = await (await page.waitForSelector('.activity')).textContent();
    check('Settings tells its owner who did what, by name, newest first', /^.*joined.*invited a developer/s.test(told)
        && told.includes(`made_up_local made crossbind account`) && await page.isVisible(`pre[aria-label="Account ID"]:has-text("${team}")`), told.slice(0, 300));
    check('the owner can delete a free organization', await page.isVisible('button:has-text("Delete organization")'));
    await both(page, inspect, 'settings');
    await page.goto(`${origin}/members`);

    await page.click(`${row} button:has-text("Remove")`);
    await page.click('dialog[open] button.danger:has-text("Remove")');
    await page.waitForSelector(row, { state: 'detached' });
    check('its owner removes a member after asking', await page.locator('.people li').count() === 1);

    // The removed person opens the link, signed in now: it shows its role and joins at once.
    await ada.goto(link);
    await ada.waitForSelector('h1:has-text("Join Crew")');
    check('a link opened signed in shows its role', /as a viewer\./.test(await ada.textContent('section.blank p')));
    await ada.click('button.primary:has-text("Join")');
    await ada.waitForURL(`${origin}/`);
    await ada.goto(`${origin}/members`);
    await ada.click('button:has-text("Leave organization")');
    await ada.click('dialog[open] button.danger:has-text("Leave")');
    await ada.waitForURL(`${origin}/`);
    check('a member leaves the team after asking, and is back in its own workspace', await isIn(ada, 'Personal'));
    await ada.goto(mailed);
    check('a used invitation says it has ended', await ada.waitForSelector('h1:has-text("This invitation has ended")').then(() => true, () => false));
    await ada.goto(`${origin}/join#x`);
    check('a link cut short says so', await ada.waitForSelector('h1:has-text("This invitation link is incomplete")').then(() => true, () => false));
    await other.close();

    await page.goto(`${origin}/members`);
    await page.waitForSelector('h1:has-text("Members")');
    check('an invitation that was used leaves Pending', await page.locator(pending).count() === 0);
    await page.reload();
    await page.waitForSelector('input[name=email]');
    check('reloading keeps invitations available', await page.isVisible('button:has-text("Send invitation")'));
    await page.goto(`${origin}/settings`);
    await page.click('button:has-text("Delete organization")');
    await page.fill('dialog[open] input[name=name]', 'Cre');
    const isHeld = await page.isDisabled('dialog[open] button.danger');
    await page.fill('dialog[open] input[name=name]', 'Crew');
    await page.click('dialog[open] button.danger:has-text("Delete organization")');
    await page.waitForURL(`${origin}/`);
    const left = await (await page.request.get(`${origin}/dashboard/api/page/shell`, { headers: { origin } })).json();
    check('the team is deleted by typing its name, and its owner is back in its own workspace', isHeld
        && await isIn(page, 'Personal') && !left.workspaces.some(({ id }) => id === team));
}
