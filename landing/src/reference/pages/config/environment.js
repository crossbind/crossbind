export default {
    slug: 'config/environment',
    title: 'Environment variables',
    description: 'The environment variables crossbind reads, at build time and in the app.',
    lede: 'The environment variables crossbind and the apps it builds read.',
    blocks: [
        {
            type: 'entries',
            items: [
                {
                    name: '`CROSSBIND_APP_URL`',
                    text: 'Opens this page instead of `crossbind://app/`, in a debug build only; the Vite plugin sets it to the dev server.',
                },
                {
                    name: '`CROSSBIND_APP_DEV_SERVER`',
                    text: 'In a debug build on an iPhone or iPad, the dev server\'s address and port, as `192.168.1.6:5173` or `[2001:db8::5]:5173`: the app listens on the device\'s `localhost` at the port of `CROSSBIND_APP_URL` and carries every connection there to it. `crossbind app dev -p ios -a device` sets it, and `CROSSBIND_APP_URL` to `http://localhost:<port>/`.',
                },
                {
                    name: '`CROSSBIND_APP_CONSOLE`',
                    text: 'Writes the page\'s console and uncaught errors to the app\'s output; on during development. A Windows app has no console of its own, so it writes only to an output that is redirected, as a development session\'s is. With it, an app that cannot start says why in its output alone, without a message box.',
                },
            ],
        },
        {
            type: 'p',
            text: 'An Android app takes them as its activity\'s string extras (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) and writes to logcat, under the tag `Crossbind`: the URL only on `localhost`, and the console only in a debuggable app.',
        },
    ],
};
