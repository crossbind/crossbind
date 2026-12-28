import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { HERMES } from '../../../extensions/app/src/utils/hermes.js';

export { cachedHermes, prepareHermes, watchGradle } from '../../../extensions/app/src/devices/hermes.js';

const jsi = join(import.meta.dirname, '../../../extensions/app/third_party/jsi');

// On a Mac with the app's Hermes already built, run the same JNI code against the native framework.
export function hostHermes() {
    const apple = join(homedir(), '.crossbind/cache/hermes', HERMES.version, 'source/destroot');
    const frameworks = join(apple, 'Library/Frameworks/macosx');
    if (process.platform !== 'darwin' || !existsSync(join(frameworks, 'hermesvm.framework'))) return null;
    return ['-I' + join(apple, 'include'), join(jsi, 'jsi.cpp'), '-F' + frameworks, '-framework', 'hermesvm', '-Wl,-rpath,' + frameworks];
}
