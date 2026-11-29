import { initNative, slug } from './native/native.h';

await initNative();

const text = await slug('Steps that use the device');
await learn.call('clipboard.writeText', { text });
console.log('On the clipboard:', text);
