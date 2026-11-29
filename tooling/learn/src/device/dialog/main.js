import { initNative, greeting } from './native/native.h';

await initNative();

const message = await greeting('crossbind', new Date().getHours());
await learn.call('dialog.message', { message });
console.log('The dialog closed:', message);
