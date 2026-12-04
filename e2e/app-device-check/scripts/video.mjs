// Makes public/device-check.mp4, the project's own video, which the repository never keeps: about 60 s and 8 MB of
// ffmpeg's test pattern and a tone, H.264 and AAC, its index at the start so that a player starts before it has it all.
import { spawnSync } from 'node:child_process';
import { mkdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const PUBLIC = fileURLToPath(new URL('../public/', import.meta.url));
const OUT = `${PUBLIC}device-check.mp4`;
const SECONDS = 60;
const HOW_TO_GET = 'get it from https://ffmpeg.org/download.html, or with Homebrew on a Mac: brew install ffmpeg, or brew upgrade ffmpeg where it is there and does not run. Then run this again.';

const version = spawnSync('ffmpeg', ['-hide_banner', '-version'], { encoding: 'utf8' });
if (version.error || version.status !== 0) {
    const said = version.error ? 'ffmpeg is not on this computer' : `ffmpeg does not run here: ${version.stderr.trim().split('\n')[0] || version.signal}`;
    console.error(`${said}. To make the video, ${HOW_TO_GET}`);
    process.exit(1);
}
mkdirSync(PUBLIC, { recursive: true });
const made = spawnSync('ffmpeg', [
    '-hide_banner', '-loglevel', 'error', '-y',
    '-f', 'lavfi', '-i', `testsrc2=size=1280x720:rate=30:duration=${SECONDS}`,
    '-f', 'lavfi', '-i', `sine=frequency=440:duration=${SECONDS}`,
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-b:v', '1000k', '-maxrate', '1000k', '-bufsize', '2000k',
    '-c:a', 'aac', '-b:a', '64k',
    '-movflags', '+faststart',
    OUT,
], { stdio: 'inherit' });
if (made.status !== 0) {
    console.error(`ffmpeg did not make ${OUT}: it ended with ${made.status ?? made.signal}`);
    process.exit(1);
}
console.log(`${OUT}: ${SECONDS} s, ${(statSync(OUT).size / 1e6).toFixed(1)} MB`);
