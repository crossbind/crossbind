import { device, invoke, windows } from '@crossbind/extension-app/page';
// A bound header would bring it, whose SWIG the project does not need.
import '/crossbind.js';

// Every load of a page says which one it is: its HTML, a script and a fetched file of names both pages have, and where it
// shows. The main window's then takes the next step, each one from the page the step before it brought.
const SIDE = '/?side#/deep';
const isSide = location.search === '?side';
const steps = new URLSearchParams(sessionStorage.getItem('e2e-steps') ?? '');
const step = Number(steps.get('step') ?? 0);
const next = () => sessionStorage.setItem('e2e-steps', `step=${step + 1}`);

await globalThis.Crossbind.initNative();
const fetched = await (await fetch('/version.json')).json();
const nativePart = await invoke('pages.nativePart');
console.log(`SHOWN ${JSON.stringify({
    window: isSide ? 'side' : 'main', step: isSide ? null : step, html: document.title, script: globalThis.pageVersion, fetched,
    hash: location.hash, nativePart,
})}`);

const failureOf = (promise) => promise.then(() => null, (error) => error.message);
const settle = () => new Promise((done) => { setTimeout(done, 1500); });
const MAIN_STEPS = [
    async () => {
        console.log(`REFUSED ${JSON.stringify([
            await failureOf(invoke('pages.use', { page: '/no/such/folder' })), await failureOf(invoke('pages.use', { page: 'page' })),
        ])}`);
        if (device.formFactor === 'desktop') await windows.open({ path: SIDE });
        await settle();
        next();
        await invoke('pages.use', { page: 'second' });
    },
    async () => {
        await settle();
        next();
        await invoke('pages.use', { page: '' });
    },
    async () => {
        await settle();
        await invoke('pages.next');
        console.log('OPEN AGAIN');
    },
];
// The side window moves within its page, which its next load takes back to the URL it opened with.
if (isSide) location.hash = '#/moved';
// The app opened again shows the second page from its start on, and no step follows.
const isOpenedAgain = step === 0 && document.title === 'second';
if (isOpenedAgain) {
    await settle();
    console.log('SETTLED');
} else if (!isSide) await MAIN_STEPS[step]?.();
