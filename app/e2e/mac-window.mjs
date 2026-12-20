import { setTimeout as sleep } from 'node:timers/promises';

// Only the test app's on-screen windows. A sheet can precede the main window in front-to-back order.
const windowOf = (pid) => `ObjC.import('CoreGraphics');
const list = $.CGWindowListCopyWindowInfo(0, 0);
const windows = Array.from({ length: $.CFArrayGetCount(list) }, (_, at) => ObjC.deepUnwrap(ObjC.castRefToObject($.CFArrayGetValueAtIndex(list, at))));
const area = (window) => window.kCGWindowBounds.Width * window.kCGWindowBounds.Height;
const found = windows.filter((window) => window.kCGWindowOwnerPID === ${pid} && window.kCGWindowLayer === 0 && window.kCGWindowIsOnscreen && window.kCGWindowAlpha > 0 && area(window) > 0)
    .sort((a, b) => area(b) - area(a))[0];
found ? String(found.kCGWindowNumber) : ''`;

// WindowServer can lose a window between the lookup and the capture. The page holds this screen until we
// answer. Resolve the same app's window afresh once, only for that failure. Never capture the whole display.
export async function captureWindow(pid, file, take) {
    for (let attempt = 0; attempt < 2; attempt += 1) {
        const window = (await take('osascript', ['-l', 'JavaScript', '-e', windowOf(pid)], { encoding: 'utf8' })).stdout.trim();
        if (window) {
            try {
                await take('screencapture', ['-o', '-x', `-l${window}`, file]);
                return;
            } catch (error) {
                if (attempt || error.stderr?.trim() !== 'could not create image from window') throw error;
            }
        } else if (attempt) throw new Error(`No visible window for app ${pid} while taking ${file}`);
        console.warn(`Could not capture window ${window || '(none)'} of app ${pid} for ${file}, checking the window list again`);
        await sleep(200);
    }
}
