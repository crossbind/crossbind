import mobile from '@crossbind/core-mobile';

export default function inAppReview() {
    return mobile(import.meta.dirname, 'in-app-review', {
        className: 'InAppReview',
        maven: ['com.google.android.play:review:2.0.2'],
    });
}
