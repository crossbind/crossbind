import mobile from '@crossbind/core-mobile';

export default function secureStorage() {
    return mobile(import.meta.dirname, 'secure-storage', {
        className: 'SecureStorage',
    });
}
