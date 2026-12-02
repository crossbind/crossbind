import { initNative, countBright, allocBuffer, writeBuffer } from './native/native.h';

await initNative();

const picture = await learn.camera();
const pixels = await allocBuffer(picture.data.length);
await writeBuffer(pixels, picture.data);
const bright = await countBright(pixels, picture.data.length, 128);
console.log(bright, 'bright pixels');
