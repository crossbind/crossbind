import { initNative, morse } from './native/native.h';

await initNative();

const pattern = await morse('SOS');
console.log(pattern);
await learn.call('haptics.impact', { pattern });
console.log('Played');
