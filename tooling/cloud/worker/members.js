import { hashOf, nameOf } from './accounts.js';
import { list, missing } from './access.js';
import { nowOf, requireCloud } from './cloud-http.js';
import { cloudOrigin } from './origins.js';
import { emailPattern, mailBudget } from './passwordless.js';
import { emailReady } from './session.js';

const MINUTE = 60000;
const ROLE_WORDS = { admin: 'an admin', developer: 'a developer', viewer: 'a viewer' };
const escape = (text) => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Rank invitations once for the organization. A correlated lookup would scan its invitations for each member.
export const membersOf = async (db, wid) => (await list(db, `WITH joined AS (
        SELECT accepted_by,sent_to,row_number() OVER (PARTITION BY accepted_by ORDER BY expires DESC,hash) AS position
        FROM invitations WHERE workspace=?1 AND accepted_by IS NOT NULL AND sent_to IS NOT NULL
    )
    SELECT m.role,CAST(u.id AS TEXT) AS id,COALESCE(u.name,u.login) AS login,i.sent_to AS invitedAs
    FROM memberships m JOIN users u ON u.id=m.user_id LEFT JOIN joined i ON i.accepted_by=m.user_id AND i.position=1
    WHERE m.workspace=?1 AND m.role IN ('owner','admin','developer','viewer')`, wid)).map((one) => ({ ...one, login: nameOf(one) }));
export const invitesOf = (db, wid, at) => list(db, `SELECT substr(hash,1,24) AS id,role,expires,sent_to AS sentTo FROM invitations
            WHERE workspace=? AND accepted_by IS NULL AND expires>? AND role IN ('admin','developer','viewer') ORDER BY expires DESC`, wid, at);
// The daily cleanup's: invitations past their day, but the one a member joined by while it is a member, as membersOf
// reads its address.
export const pruneInvitations = (db, at) => db.prepare(`DELETE FROM invitations WHERE expires<=? AND (accepted_by IS NULL
    OR NOT EXISTS (SELECT 1 FROM memberships m WHERE m.workspace=invitations.workspace AND m.user_id=invitations.accepted_by))`).bind(at);

// What an invitation's link shows before it joins: the team, the role, who made it and the address it was sent to, which
// its holder has from that address's inbox, and to one already in the team, that it is, with the team's id to open it.
export async function invitationOf(context, token, user) {
    requireCloud(typeof token === 'string');
    const row = await context.env.DB.prepare(`SELECT w.id AS wid,w.name AS workspace,i.role,i.expires,i.sent_to AS sentTo,CAST(u.id AS TEXT) AS id,COALESCE(u.name,u.login) AS login,
            EXISTS (SELECT 1 FROM memberships m WHERE m.workspace=i.workspace AND m.user_id=?3) AS isMember
        FROM invitations i JOIN workspaces w ON w.id=i.workspace LEFT JOIN users u ON u.id=i.invited_by
        WHERE i.hash=?1 AND i.expires>?2 AND i.accepted_by IS NULL AND i.role IN ('admin','developer','viewer')`).bind(await hashOf(token), nowOf(context), user.id).first();
    missing(row);
    const { workspace, role, expires } = row;
    return {
        workspace, role, expires, by: row.id ? nameOf(row) : null, ...(row.sentTo ? { sentTo: row.sentTo } : {}), ...(row.isMember ? { isMember: true, id: row.wid } : {}),
    };
}

// The address an invitation goes to, checked, and counted with a sign-in's codes to it.
export async function inviteeOf(context, email) {
    if (email === undefined) return null;
    const address = typeof email === 'string' ? email.trim().toLowerCase() : '';
    requireCloud(address.length <= 254 && emailPattern.test(address), 400, 'Enter a valid email address.');
    requireCloud(emailReady(context.env), 503, 'Email delivery is not configured.');
    await mailBudget(context, 'network.' + context.network, 10 * MINUTE, 12);
    await mailBudget(context, 'address.' + address, 60 * MINUTE, 6);
    await mailBudget(context, 'all', 60 * MINUTE, 500);
    return address;
}

// The link carries its secret after `#`, which no server sees. Neither is ever logged.
export async function sendInvitation(context, { to, token, team, role, by }) {
    const link = `${cloudOrigin(new URL(context.request.url).origin)}/join#${token}`;
    const lead = `${by} invited you to ${team} on crossbind Cloud, as ${ROLE_WORDS[role]}.`;
    const tail = 'The invitation ends in 24 hours, and the first account that opens it joins. If you did not expect it, ignore this email.';
    await context.env.EMAIL.send({
        from: context.env.EMAIL_FROM, to, subject: `Join ${team} on crossbind Cloud`,
        text: `${lead}\n\nJoin: ${link}\n\n${tail}`,
        html: `<p>${escape(lead)}</p><p><a href="${escape(link)}">Join ${escape(team)}</a></p><p>${escape(tail)}</p>`,
    });
}
