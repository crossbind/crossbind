// The e2e app's page-navigation, which takes the host's place, refuses every navigation beyond the app's origins but a
// page of no role's and its way back, and keeps what each asked, for src/main.js to check.
export default function pageNavigation() {
    return {
        name: 'e2e-page-navigation',
        contract: 13,
        root: import.meta.dirname,
        gives: {
            'app:part': {
                roles: ['page-navigation'],
                sources: ['navigation.cpp'],
            },
        },
    };
}
