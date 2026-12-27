// Each system's public store page, null until the app is out there.
export const APP_DOWNLOADS = {
    iOS: 'https://apps.apple.com/app/id6851753642',
    Android: 'https://play.google.com/store/apps/details?id=dev.crossbind.lab',
    macOS: null,
    Windows: 'https://apps.microsoft.com/detail/9N1R22HC5TWN',
    Linux: 'https://snapcraft.io/crossbind-lab',
};

export default {
    kind: 'lab',
    slug: 'lab',
    title: 'crossbind Lab',
    summary: 'A mobile and desktop app for learning, coding and previewing crossbind projects.',
    description: 'Learn, code and preview your projects on any device.',
    section: 'Lab',
    path: '/lab',
    href: '/lab/',
    lede: 'In your project folder, sign in with the same account you use in the app.',
    blocks: [
        { type: 'h2', id: 'start', text: 'Preview a project' },
        { type: 'code', file: 'shell', code: 'npx crossbind login' },
        {
            type: 'tabs',
            tabs: [
                {
                    id: 'local',
                    label: 'Local network',
                    blocks: [
                        { type: 'p', text: 'Keep the server running and connect both devices to the same network.' },
                        { type: 'code', file: 'shell', code: 'npx crossbind app preview' },
                    ],
                },
                {
                    id: 'cloud',
                    label: 'Cloud snapshot',
                    blocks: [
                        { type: 'p', text: 'Upload a copy of your web build to crossbind cloud and open it from any network.' },
                        { type: 'code', file: 'shell', code: 'npx crossbind app preview --cloud' },
                    ],
                },
            ],
        },
        { type: 'p', text: 'Scan the QR code in the terminal or choose your project in the app’s Projects tab.' },
        { type: 'h2', id: 'learn', text: 'Learn' },
        { type: 'p', text: 'Follow a lesson and call a C++ or Rust function from JavaScript. Try the camera or clipboard on your device.' },
        { type: 'h2', id: 'playground', text: 'Playground' },
        { type: 'p', text: 'Run the bundled samples without signing in. Sign in to compile your own C++ or Rust code.' },
    ],
};
