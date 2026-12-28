import { AllSymbols, Native, initNative } from 'fixture/node/wasm';

const module = await initNative();
if (AllSymbols !== module || module.Native !== Native) throw new Error('Missing live Wasm exports');
const result: string = Native.sample();
if (result !== 'J₃ * (2*J₃) = 6*J₃') throw new Error('Incorrect matrix product');
console.log('wasm', result);
