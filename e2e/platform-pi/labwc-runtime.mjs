// Fetch only the missing packages for the local crossbind-linux-gui ARM64 Debian 13 image.
// This networked step has no project mounts. The application tests run separately with --network=none.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { dirname, resolve } from 'node:path';

const archive = resolve(import.meta.dirname, '../../.chatgpt/validation/pi/labwc-debian13.tar');
const sha256 = '87d9c1fe7d5edfe9b0102593d7d4b99bd3d232a69e72aed462bb86557bdcbaf7';
const verify = bytes => assert.equal(createHash('sha256').update(bytes).digest('hex'), sha256,
    'Unexpected labwc runtime. Check the Debian 13 image and the signed package versions.');

export function labwcArchive() {
    if (!fs.lstatSync(archive, { throwIfNoEntry: false })?.isFile()) throw new Error('Run node e2e/platform-pi/labwc-runtime.mjs first.');
    verify(fs.readFileSync(archive));
    return archive;
}

if (import.meta.main) {
    const bytes = execFileSync('docker', [
        'run', '--rm', '--pull=never', '--platform=linux/arm64', '--user=0:0', '--security-opt=no-new-privileges',
        '--entrypoint', '/bin/sh', 'crossbind-linux-gui:latest', '-ec', `
            export LC_ALL=C
            apt-get -o Acquire::Retries=1 -o Acquire::Languages=none update >/dev/null
            apt-get --no-install-recommends --download-only -y install labwc=0.8.3-1 wayland-utils=1.2.0-2 xauth=1:1.1.2-1.1 >/dev/null
            cd /var/cache/apt/archives
            tar --sort=name --mtime=@0 --owner=0 --group=0 --mode=0644 -cf - *.deb
        `,
    ], { maxBuffer: 8 << 20, timeout: 120000 });
    verify(bytes);
    fs.mkdirSync(dirname(archive), { recursive: true });
    if (!fs.existsSync(archive)) fs.writeFileSync(archive, bytes, { flag: 'wx' });
    console.log('Verified ARM64 labwc runtime', labwcArchive());
}
