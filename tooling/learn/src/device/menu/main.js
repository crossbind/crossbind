import { initNative, planets, weightOn } from './native/native.h';

const m = await initNative();

const items = await m.toArray(await planets());
const planet = await learn.call('actions.show', { title: '70 kg on another planet', items });
if (planet === null) console.log('Cancelled');
else console.log(`70 kg on ${planet} reads`, (await weightOn(planet, 70)).toFixed(1));
