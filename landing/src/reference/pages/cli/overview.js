export default {
    slug: 'cli',
    title: 'CLI',
    label: 'Overview',
    description: 'Every crossbind command and its options.',
    lede: 'The `crossbind` command builds native code, builds and opens apps, and manages extensions, licenses, build containers and settings. Bundler plugins and React Native run `crossbind build` for you.',
    blocks: [
        { type: 'h2', id: 'commands', text: 'Commands at a glance' },
        {
            type: 'table',
            head: ['Command', 'Does'],
            rows: [
                ['[`build`](/reference/cli/build/)', 'compiles the project'],
                [
                    '[`app`](/reference/cli/app/)',
                    'builds an app, opens it on the dev server, or makes the key pair for its updates',
                ],
                [
                    '[`add`](/reference/cli/add/)',
                    'installs an extension and adds it to `crossbind.config.js`',
                ],
                ['[`licenses`](/reference/cli/licenses/)', 'lists the licenses of the native dependencies'],
                ['[`clean-deps`](/reference/cli/clean-deps/)', 'deletes the dependencies built from source'],
                ['[`docker`](/reference/cli/docker/)', 'manages the toolchain containers'],
                ['[`runner`](/reference/cli/runner/)', 'starts, removes or scaffolds build runners'],
                [
                    '[`doctor`](/reference/cli/doctor/)',
                    'checks this machine and the project for what a build needs',
                ],
                [
                    '[`login`, `logout`, `usage`, `account delete`](/reference/cli/account/)',
                    'your crossbind cloud account',
                ],
                ['[`config`](/reference/cli/config/)', 'the machine settings in `~/.crossbind/config.json`'],
                [
                    '[`npm create crossbind`](/reference/cli/create-crossbind/)',
                    'scaffolds a project from a template',
                ],
            ],
        },
        {
            type: 'p',
            text: 'Run it from a package script or with `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` and `--version` (`-V`) work anywhere; the other commands need a project in the current folder. `--help` after a command lists its options. Set `DEBUG=1` to see the whole error of a failure.',
        },
    ],
};
