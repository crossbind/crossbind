import { firstError, plainLog } from './log.js';

// The three kinds of access a project key gives, each the scopes of worker/grants.js it holds.
const READ = ['usage:read', 'builds:read', 'artifacts:read', 'snapshots:read'];
export const ACCESS = [
    { id: 'read', scopes: READ },
    { id: 'build', scopes: [...READ, 'builds:write'] },
    { id: 'share', scopes: [...READ, 'builds:write', 'snapshots:write'] },
];

const same = (one, other) => one.length === other.length && one.every((scope) => other.includes(scope));
export const accessOf = (scopes) => ACCESS.find((access) => same(access.scopes, scopes))?.id ?? null;

const NAME = /^[\w.-]+$/;
const GITHUB = /^(?:(?:https?:\/\/)?(?:www\.)?github\.com\/|git@github\.com:)?([^/\s]+)\/([^/\s]+?)(?:\.git)?(?:\/.*)?$/;

// owner/name from what is copied off GitHub: the page's address, a clone address or owner/name itself.
export function repositoryOf(typed) {
    const [, owner, name] = GITHUB.exec(typed.trim()) ?? [];
    return owner && NAME.test(owner) && NAME.test(name) ? `${owner}/${name}` : null;
}

export function workflowOf(repository, file, branch) {
    return `${repository}/.github/workflows/${file.replace(/^\.github\/workflows\//, '')}@refs/heads/${branch}`;
}

const MOST_LINES = 400;

// A failed build as an assistant needs it: what and when, its first error, then the end of its log.
export function forAssistant({ name, build, log }) {
    const when = new Date(build.at).toISOString().slice(0, 16).replace('T', ' ');
    const lines = plainLog(log).trimEnd().split('\n');
    return [
        `The crossbind Cloud build ${build.id} of ${name} failed on ${when} UTC.`,
        '', 'First error:', firstError(log),
        '', lines.length > MOST_LINES ? `Last ${MOST_LINES} lines of the log:` : 'Log:', lines.slice(-MOST_LINES).join('\n'),
    ].join('\n');
}
