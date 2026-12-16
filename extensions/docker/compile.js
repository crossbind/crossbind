import { spawnSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { withLockSync } from 'crossbind/kit';

// One full parallel build can use most of Docker Desktop's VM. Share the turn across workspaces.
const lock = path.join(os.homedir(), '.crossbind', 'docker-compile.lock');
const result = withLockSync(lock, () => spawnSync('docker', process.argv.slice(2), { stdio: 'inherit' }),
    { heldBy: 'another build is compiling in Docker' });
if (result.error) throw result.error;
if (result.signal) process.kill(process.pid, result.signal);
else process.exitCode = result.status;
