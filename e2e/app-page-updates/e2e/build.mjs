import { spawnSync } from 'node:child_process';
import { privateText } from './key.mjs';

// The app, and the update of its own page, whose list names the native part the app asks for.
const env = { ...process.env, CROSSBIND_UPDATER_PRIVATE_KEY: privateText };
for (const command of ['crossbind build', 'crossbind updater build']) {
    const { status } = spawnSync(command, { env, stdio: 'inherit', shell: true });
    if (status !== 0) process.exit(status ?? 1);
}
