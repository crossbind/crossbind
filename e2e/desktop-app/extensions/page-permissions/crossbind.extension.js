// The e2e app's page-permissions, which takes the host's place, answers what the page asks to use at once and keeps
// what each request asked for, for src/main.js to check.
export default function pagePermissions() {
    return {
        name: 'e2e-page-permissions',
        contract: 13,
        root: import.meta.dirname,
        gives: {
            'app:part': {
                roles: ['page-permissions'],
                sources: ['permissions.cpp'],
                android: { java: 'android', class: 'dev.crossbind.e2e.pagepermissions.PagePermissionsExtension' },
            },
        },
    };
}
