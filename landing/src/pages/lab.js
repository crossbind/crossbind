// Each system's public store page, null until the app is out there.
export const APP_DOWNLOADS = {
    iOS: 'https://apps.apple.com/app/id6851753642',
    Android: 'https://play.google.com/store/apps/details?id=dev.crossbind.lab',
    'Meta Quest': 'https://www.meta.com/experiences/1532809923247703/',
    macOS: null,
    Windows: 'https://apps.microsoft.com/detail/9N1R22HC5TWN',
    Linux: 'https://snapcraft.io/crossbind-lab',
};

const login = [
    { type: 'p', text: 'In your project folder, sign in with the same account you use in the app.' },
    { type: 'code', file: 'shell', code: 'npx crossbind login' },
];
const open = { type: 'p', text: 'Scan the QR code in the terminal or choose your project in the app’s Projects tab.' };

export default {
    kind: 'lab',
    slug: 'lab',
    demo: { name: 'crossbind Lab', href: '/preview/lab/' },
    title: 'crossbind Lab',
    summary: 'A mobile and desktop app for learning, coding and previewing crossbind projects.',
    description: 'Learn, code and preview your projects on any device.',
    section: 'Lab',
    path: '/lab',
    href: '/lab/',
    lede: 'Simulate native controls in your browser or preview your project on a device in crossbind Lab.',
    blocks: [
        { type: 'h2', id: 'start', text: 'Preview a project' },
        {
            type: 'tabs',
            tabs: [
                {
                    id: 'web',
                    label: 'Browser',
                    blocks: [
                        { type: 'p', text: 'Run this command in your project folder and open the local link. No sign-in is needed.' },
                        { type: 'code', file: 'shell', code: 'npx crossbind app preview --web' },
                    ],
                },
                {
                    id: 'local',
                    label: 'Local network',
                    blocks: [
                        ...login,
                        { type: 'p', text: 'Keep the server running and connect both devices to the same network.' },
                        { type: 'code', file: 'shell', code: 'npx crossbind app preview' },
                        open,
                    ],
                },
                {
                    id: 'cloud',
                    label: 'Cloud snapshot',
                    blocks: [
                        ...login,
                        { type: 'p', text: 'Upload a copy of your web build to crossbind cloud and open it from any network.' },
                        { type: 'code', file: 'shell', code: 'npx crossbind app preview --cloud' },
                        open,
                    ],
                },
            ],
        },
        { type: 'h2', id: 'learn', text: 'Learn' },
        { type: 'p', text: 'Follow a lesson and call a C++ or Rust function from JavaScript. Try the camera or clipboard on your device.' },
        { type: 'h2', id: 'playground', text: 'Playground' },
        { type: 'p', text: 'Run the bundled samples without signing in. Sign in to compile your own C++ or Rust code.' },
    ],
};
