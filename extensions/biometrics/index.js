import mobile from '@crossbind/core-mobile';

export default function biometrics({ faceIdUsage = 'Authenticate to unlock this app.' } = {}) {
    return mobile(import.meta.dirname, 'biometrics', {
        className: 'Biometrics',
        ios: { plist: { NSFaceIDUsageDescription: faceIdUsage } },
        android: { permissions: ['android.permission.USE_BIOMETRIC'] },
    });
}
