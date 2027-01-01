export default {
    slug: 'cli/account',
    title: 'login, logout, usage and account',
    label: 'account',
    description: 'The commands of your crossbind cloud account.',
    lede: 'Sign in to crossbind cloud, see what you used, sign out, and delete the account.',
    blocks: [
        {
            type: 'entries',
            items: [
                {
                    name: '`login`',
                    text: 'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.',
                },
                {
                    name: '`logout [--all]`',
                    text: 'Forgets and revokes this machine\'s token. `--all` revokes the tokens of every machine signed in to the account.',
                },
                {
                    name: '`usage`',
                    text: 'This month\'s cloud build time by image and what is left, and today\'s playground compiles left.',
                },
                {
                    name: '`account delete --yes`',
                    text: 'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.',
                },
                {
                    name: '`cloud`, `cloud workspaces`, `cloud usage`, `cloud projects`, `cloud create <name>`',
                    text: 'List workspaces, view usage and list or create projects.',
                },
                {
                    name: '`cloud compile <file> [--key <id>]`, `cloud builds`, `cloud logs <id>`, `cloud artifact <id>`',
                    text: 'Build a Playground JSON file, list builds and read logs or results. Reuse the same key for retries.',
                },
                {
                    name: '`cloud previews`, `cloud upload <directory>`',
                    text: 'List shared previews or upload a web build for project members.',
                },
                {
                    name: '`--workspace <id>`, `--project <id>`',
                    text: 'Select the workspace and project. For CI, set `CROSSBIND_API_KEY` or grant a GitHub Actions workflow `id-token: write` and set `CROSSBIND_OIDC_GRANT`.',
                },
            ],
        },
        {
            type: 'code',
            file: 'shell',
            code: `crossbind login
crossbind cloud workspaces
export CROSSBIND_WORKSPACE="<workspace-id>"
crossbind cloud create demo
export CROSSBIND_PROJECT="<project-id>"
crossbind cloud compile project.json --key build-001
crossbind cloud artifact "<build-id>" > result.json`,
        },
        {
            type: 'code',
            file: 'project.json',
            code: '{"files":{"main.js":"export default 1;","native/test.h":"int add(int, int);"}}',
        },
        {
            type: 'p',
            text: 'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).',
        },
        { type: 'h2', id: 'uploads', text: 'Limits of an upload' },
        {
            type: 'ul',
            items: [
                'At most 50 MB and 500 files, with `index.html` at the root.',
                'Each upload stays for 30 days. Your next upload to the same project replaces it.',
                'An account keeps ten uploads at a time, those of `crossbind app preview --cloud` included.',
                'Every member of the workspace can open them. A viewer cannot upload.',
            ],
        },
    ],
};
