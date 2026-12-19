// The graph includes the adapter and transitive checksums once, even for multiple SDKs.
function support() {
    return {
        name: 'mobile-support', contract: 13, root: import.meta.dirname,
        gives: { 'app:part': {
            ios: { xcodeSources: ['Mobile.swift'] },
            android: { maven: [], verification: 'verification.xml' },
        } },
    };
}

export default function mobile(root, name, { product, maven, className, ios, android, brings = [], schemes, check }) {
    return {
        name, root, contract: 13,
        extensions: [support(), ...brings],
        gives: { 'app:part': {
            options({ platform }) {
                if (platform === 'ios' && ios?.entitlements?.['aps-environment'] !== undefined
                    && !['development', 'production'].includes(ios.entitlements['aps-environment'])) {
                    throw new Error('Push environment must be development or production');
                }
                check?.(platform);
                return schemes?.length ? { scheme: schemes[0] } : {};
            },
            ...(schemes?.length ? { urlSchemes: schemes } : {}),
            ios: {
                sources: ['native/ios.mm'], xcodeSources: ['native/Service.swift'],
                ...(product ? { swiftPackages: [product] } : {}), ...ios,
            },
            ...(className ? {
                android: {
                    sources: ['native/android.cpp'], java: 'native/android',
                    class: `dev.crossbind.mobile.${className}Extension`,
                    ...(maven ? { maven, verification: 'native/verification.xml' } : {}), ...android,
                },
            } : {}),
        } },
    };
}
