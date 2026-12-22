import { initNative, roman } from './native/native.h';

await initNative();

const year = await learn.call('sheet.present', { title: 'A year in Roman numerals', input: 'Year' });
if (year === null) console.log('Cancelled');
else console.log(year, 'is', await roman(Number(year)));
