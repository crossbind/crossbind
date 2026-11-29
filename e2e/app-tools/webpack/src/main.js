import { app } from 'crossbind/app';
import { initNative, Sample } from './native/sample.h';

const TOOL = 'webpack';
const QUIT_DELAY_MS = 300;
// A built app quits once it has told its sum, one on the dev server once an edit of its native code made the sum 7.
const isServed = location.protocol.startsWith('http');
const message = document.querySelector('#message') ?? document.body.appendChild(document.createElement('p'));
// The build of another platform's app alone keeps this.
if (process.env.CROSSBIND_APP_PLATFORM === 'ios') message.dataset.only = 'APP_TOOLS_IOS_ONLY';

initNative().then(async () => {
    const sum = await Sample.add(2, 3);
    const line = `APP_TOOLS ${TOOL} sum=${sum} platform=${process.env.CROSSBIND_APP_PLATFORM} url=${location.href}`;
    message.textContent = line;
    console.log(line);
    if (!isServed || sum === 7) setTimeout(() => app.quit(), QUIT_DELAY_MS);
}).catch((error) => {
    console.log(`APP_TOOLS ${TOOL} error=${error.message}`);
    app.quit();
});
