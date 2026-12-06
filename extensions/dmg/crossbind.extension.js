import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// crossbind's installer of a macOS app: a disk image that holds the app beside a link to /Applications, onto which its
// user drags it. hdiutil copies a link inside the folder it is given as a link, where it would copy all of
// /Applications for the link itself. The image is not signed: Gatekeeper would then judge it as well, where the app in
// it is what Apple notarizes.

const TRIES = 5;
const TRY_AGAIN_MS = 5000;
const BUSY = /Resource busy/;

// hdiutil says at times that a resource is busy as it makes an image, which passes: the image is then made again, so
// many times, so far apart. What hdiutil says goes with a failure, as crossbind prints a failed tool's output.
async function create(api, args, image, cwd) {
    for (let tries = 1; ; tries += 1) {
        fs.rmSync(image, { force: true });
        try {
            api.run(['hdiutil', 'create', ...args, image], { cwd });
            return;
        } catch (error) {
            if (tries === TRIES || !BUSY.test(`${error.cause?.stdout ?? ''}${error.cause?.stderr ?? ''}`)) throw error;
            await new Promise((done) => {
                setTimeout(done, TRY_AGAIN_MS);
            });
        }
    }
}

export default function dmg() {
    return {
        name: 'dmg',
        contract: 11,
        root: import.meta.dirname,
        installer: {
            platform: 'macos',
            async make(api, { app }) {
                const image = app.replace(/\.app$/, '.dmg');
                const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-dmg-'));
                try {
                    // The image's root takes the folder's permissions, which mkdtemp keeps to its owner.
                    fs.chmodSync(folder, 0o755);
                    fs.cpSync(app, path.join(folder, path.basename(app)), { recursive: true, verbatimSymlinks: true });
                    fs.symlinkSync('/Applications', path.join(folder, 'Applications'));
                    await create(api, ['-volname', api.app.name, '-srcfolder', folder, '-fs', 'HFS+', '-format', 'UDZO'], image, path.dirname(app));
                } finally {
                    fs.rmSync(folder, { recursive: true, force: true });
                }
                return [image];
            },
        },
    };
}
