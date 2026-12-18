import { app } from '@crossbind/extension-app/page';
import { licenses } from 'crossbind/licenses';
import { clsx } from 'clsx';
import { initNative, Sample } from './native/sample.h';
import { TEXT } from './text.js';

const TOOL = 'rolldown';
const QUIT_DELAY_MS = 300;
const TICK_MS = 400;
// A built app quits once it has told what it shows; one on crossbind's dev server once its text says so.
const isServed = location.protocol.startsWith('http');
const message = document.querySelector('#message') ?? document.body.appendChild(document.createElement('p'));
// The build of another platform's app alone keeps this.
if (process.env.CROSSBIND_PLATFORM === 'ios') message.dataset.only = 'APP_TOOLS_IOS_ONLY';
// The page's loads in this window: a reload counts on, and an app opened anew starts again.
const loads = Number(sessionStorage.getItem('app-tools-loads') ?? 0) + 1;
sessionStorage.setItem('app-tools-loads', String(loads));

initNative().then(async () => {
    const sum = await Sample.add(2, 3);
    const pid = await Sample.pid();
    // The page's licenses, which a build lists and a dev server has none of; and a package of npm's the page holds.
    const listed = await licenses().then((list) => list.length, () => 'none');
    message.dataset.kind = clsx('app-tools', { served: isServed });
    const extra = '';
    const color = getComputedStyle(message).color.replaceAll(' ', '');
    const line = `APP_TOOLS ${TOOL} sum=${sum} platform=${process.env.CROSSBIND_PLATFORM} url=${location.href} text=${TEXT} loads=${loads} pid=${pid} licenses=${listed} color=${color}${extra}`;
    message.textContent = line;
    console.log(line);
    if (!isServed || TEXT === 'quit') setTimeout(() => app.quit(), QUIT_DELAY_MS);
    if (!isServed) return;
    // The app's native calls go on while the session builds, which shows the window still works.
    setInterval(async () => console.log(`APP_TOOLS_TICK ${TOOL} pid=${pid} loads=${loads} add=${await Sample.add(1, 1)}`), TICK_MS);
}).catch((error) => {
    console.log(`APP_TOOLS ${TOOL} error=${error.message}`);
    app.quit();
});
