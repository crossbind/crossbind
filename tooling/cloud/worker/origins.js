// A browser's session, its pages and its passkeys are the Cloud host's; the API host takes tokens, and gives the providers
// the callbacks they list (worker/hosts.js). Never derive a trusted sibling from the incoming Host, Origin or a return URL.
const deployments = ['', '-staging'].map((suffix) => ({
    api: 'https://api' + suffix + '.crossbind.dev',
    cloud: 'https://cloud' + suffix + '.crossbind.dev',
    snapshots: 'https://snapshots' + suffix + '.crossbind.dev',
}));

export const siteFor = (role, origin) => deployments.find((site) => site[role] === origin);
// The host of a role beside a deployment's host; any other origin, as a local run's, is every role itself.
const beside = (role) => (origin) => deployments.find((site) => Object.values(site).includes(origin))?.[role] ?? origin;
export const apiOrigin = beside('api');
export const cloudOrigin = beside('cloud');
