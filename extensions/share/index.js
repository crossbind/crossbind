import mobile from '@crossbind/core-mobile';

export default function share() {
    return mobile(import.meta.dirname, 'share', {
        className: 'Share',
    });
}
