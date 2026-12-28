import fs from 'node:fs';
import { join } from 'node:path';
import { piKiosk } from '@crossbind/extension-raspberry-pi';

export default piKiosk({
    root: import.meta.dirname,
    id: 'dev.crossbind.pikiosk',
    name: 'Offline screenings',
    source: '../../platform-web/tv',
    files: ['index.html', 'tv.js'],
    prepare(directory) {
        fs.appendFileSync(join(directory, 'tv.js'), fs.readFileSync(join(import.meta.dirname, 'startup.js')));
    },
});
