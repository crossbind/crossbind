import mobile from '@crossbind/core-mobile';

export default function amplitude() {
    return mobile(import.meta.dirname, 'amplitude', {
        product: { url: 'https://github.com/amplitude/Amplitude-Swift.git', version: '1.20.3', product: 'AmplitudeSwift' },
        className: 'Amplitude',
        maven: ['com.amplitude:analytics-android:1.37.2'],
    });
}
