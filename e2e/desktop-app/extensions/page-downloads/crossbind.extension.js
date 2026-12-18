// The e2e app's page-downloads, which takes the host's place, saves the page's downloads without asking and keeps how
// each ended, for src/main.js to check.
export default function pageDownloads() {
    return {
        name: 'e2e-page-downloads',
        contract: 13,
        root: import.meta.dirname,
        gives: {
            'app:part': {
                roles: ['page-downloads'],
                sources: ['downloads.cpp'],
            },
        },
    };
}
