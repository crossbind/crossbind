import { words } from './words.js';

const { activity } = words.settings;
const KIND = { project: 'project', app: 'project', member: 'member', grant: 'grant' };

// An event of Settings' Activity as a sentence: its target by the name the server found for it, or by what it was.
export function sentenceOf({ action, by, about }) {
    const who = by ?? activity.past;
    const [kind, , role] = action.split('.');
    const named = about ?? activity.unnamed[KIND[kind]];
    if (action.startsWith('member.role.')) return activity.said['member.role'](who, named, activity.as[role] ?? role);
    if (action === 'invite.created' || action === 'invite.sent') return activity.said[action](who, null, activity.as[about] ?? about);
    return activity.said[action]?.(who, named) ?? activity.other(who, action);
}
