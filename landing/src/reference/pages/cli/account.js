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
            ],
        },
        {
            type: 'p',
            text: 'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).',
        },
    ],
};
