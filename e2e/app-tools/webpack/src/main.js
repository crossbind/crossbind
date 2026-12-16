import { app } from '@crossbind/extension-app/page';
import { licenses } from 'crossbind/licenses';
import { clsx } from 'clsx';
import { initNative, Sample } from './native/sample.h';

const TOOL = 'webpack';
const QUIT_DELAY_MS = 300;
// A built app quits once it has told its sum, one on the dev server once an edit of its native code made the sum 7.
const isServed = location.protocol.startsWith('http');
const message = document.querySelector('#message') ?? document.body.appendChild(document.createElement('p'));
// The build of another platform's app alone keeps this.
if (process.env.CROSSBIND_PLATFORM === 'ios') message.dataset.only = 'APP_TOOLS_IOS_ONLY';

initNative().then(async () => {
    const sum = await Sample.add(2, 3);
    // The page's licenses, which a build lists and a dev server has none of; and a package of npm's the page holds.
    const listed = await licenses().then((list) => list.length, () => 'none');
    message.dataset.kind = clsx('app-tools', { served: isServed });
    const line = `APP_TOOLS ${TOOL} sum=${sum} platform=${process.env.CROSSBIND_PLATFORM} url=${location.href} licenses=${listed}`;
    message.textContent = line;
    console.log(line);
    if (!isServed || sum === 7) setTimeout(() => app.quit(), QUIT_DELAY_MS);
}).catch((error) => {
    console.log(`APP_TOOLS ${TOOL} error=${error.message}`);
    app.quit();
});
