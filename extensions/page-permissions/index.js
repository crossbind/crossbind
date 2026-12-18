export default function pagePermissions() {
    return {
        name: 'page-permissions',
        contract: 13,
        root: import.meta.dirname,
        gives: {
            'app:part': {
                macos: { sources: ['native/permissions.cpp'] },
                ios: { sources: ['native/permissions.cpp'] },
                linux: { sources: ['native/permissions.cpp'] },
                windows: { sources: ['native/permissions.cpp'] },
                android: { java: 'native/android', class: 'dev.crossbind.extension.pagepermissions.PagePermissionsExtension' },
            },
        },
    };
}
