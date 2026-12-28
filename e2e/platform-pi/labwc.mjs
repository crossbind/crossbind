// Generate a labwc autostart file from a staged copy. No package script edits a user's session.
// node e2e/platform-pi/labwc.mjs --enable < autostart > autostart.new
import { readFileSync } from 'node:fs';
import { autostart as stage } from '@crossbind/extension-raspberry-pi';
import kiosk from './kiosk/package.json' with { type: 'json' };

export const autostart = (text, action, command = kiosk.name) => stage(text, action, command);

if (import.meta.main) {
    const input = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(readFileSync(0));
    process.stdout.write(autostart(input, process.argv[2], process.argv[3]));
}
