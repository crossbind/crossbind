import mobile from '@crossbind/core-mobile';

export default function haptics() {
    return mobile(import.meta.dirname, 'haptics', {
        className: 'Haptics',
    });
}
