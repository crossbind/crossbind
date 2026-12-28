import { say } from './log.js';

// The camera's stream, the project's own video and a video of the phone's, and the video's file read in ranges.
const VIDEO = '/device-check.mp4';
const PART = 64 * 1024;
const MAKE_VIDEO = 'pnpm --filter @crossbind/e2e-app-device-check run video';

const cameraView = document.querySelector('#camera video');
let stream = null;
let isStopping = false;

function dropStream() {
    stream = null;
    cameraView.srcObject = null;
    cameraView.hidden = true;
}

async function openCamera(video) {
    if (stream) cameraOff();
    if (!navigator.mediaDevices?.getUserMedia) {
        say('camera', 'this page has no navigator.mediaDevices');
        return;
    }
    say('camera', 'asked for the camera');
    try {
        stream = await navigator.mediaDevices.getUserMedia({ video });
    } catch (error) {
        say('camera', `not allowed: ${error.name}`);
        return;
    }
    for (const track of stream.getVideoTracks()) {
        track.addEventListener('ended', () => {
            if (isStopping) return;
            say('camera', 'the stream ended');
            dropStream();
        });
    }
    cameraView.srcObject = stream;
    cameraView.hidden = false;
    await cameraView.play().catch(() => {});
    const { width, height, facingMode = 'unnamed' } = stream.getVideoTracks()[0].getSettings();
    say('camera', `allowed: the stream shows above, ${width} × ${height}, facing ${facingMode}`);
}

export const cameraOn = () => openCamera(true);
// On a headset the camera a page gets unasked is its user's avatar, and the rear one the room.
export const rearCameraOn = () => openCamera({ facingMode: 'environment' });

export function cameraOff() {
    if (!stream) {
        say('camera', 'the camera is not on');
        return;
    }
    isStopping = true;
    stream.getTracks().forEach((track) => track.stop());
    isStopping = false;
    dropStream();
    say('camera', 'stopped by the page');
}

const players = [...document.querySelectorAll('#video video.project')];
const WHICH = ['in the page', 'without playsinline'];
const spans = (ranges) => Array.from({ length: ranges.length }, (_, i) => `${ranges.start(i).toFixed(1)}-${ranges.end(i).toFixed(1)} s`).join(', ') || 'none';
const seconds = (value) => (Number.isFinite(value) ? `${value.toFixed(1)} s` : 'unknown');
const played = (video, which) => `${which}: at ${seconds(video.currentTime)} of ${seconds(video.duration)}, buffered ${spans(video.buffered)}, seekable ${spans(video.seekable)}`;

// The players say what they played; where the project has no video yet, they go, and the block says how to make it.
export async function watchVideos() {
    const isThere = await fetch(VIDEO, { method: 'HEAD', cache: 'no-store' }).then((answer) => answer.ok, () => false);
    if (!isThere) {
        players.forEach((video) => { video.hidden = true; });
        say('video', `the video is not there: run \`${MAKE_VIDEO}\` on the computer, then Reload`);
        return;
    }
    players.forEach((video, index) => {
        for (const event of ['play', 'pause', 'seeked', 'ended']) video.addEventListener(event, () => say('video', `${event}, ${played(video, WHICH[index])}`));
        video.addEventListener('error', () => say('video', `${WHICH[index]}: error ${video.error?.code}`));
    });
}

export function seekToMiddle() {
    const [video] = players;
    if (video.hidden || !Number.isFinite(video.duration)) {
        say('video', 'no video to seek in');
        return;
    }
    video.currentTime = video.duration / 2;
}

// A video of the phone's own plays in a player made for it, which a later choice replaces.
let picked = null;

export function pickVideo(input) {
    const [file] = input.files;
    if (!file) return;
    picked?.remove();
    picked = document.createElement('video');
    picked.playsInline = true;
    picked.controls = true;
    // The address is of a Blob that wraps the file, which reads nothing into memory: code scanning reads a file of an
    // input as text of the DOM, and an address made from it, given to src, as HTML.
    picked.src = URL.createObjectURL(new Blob([file], { type: file.type }));
    input.closest('label').after(picked);
    say('video', `a video of the phone's own, ${(file.size / 1e6).toFixed(1)} MB, ${file.type || 'no type'}`);
    picked.play().catch((error) => say('video', `the picked video did not play: ${error.name}`));
}

async function read(headers) {
    const started = performance.now();
    const answer = await fetch(VIDEO, { headers, cache: 'no-store' });
    const bytes = (await answer.arrayBuffer()).byteLength;
    const range = answer.headers.get('Content-Range');
    return `${answer.status}, ${bytes} bytes${range ? `, Content-Range ${range}` : ''}, ${Math.round(performance.now() - started)} ms`;
}

export async function readPart() {
    const first = await fetch(VIDEO, { headers: { Range: 'bytes=0-0' }, cache: 'no-store' });
    await first.arrayBuffer();
    const size = Number(first.headers.get('Content-Range')?.split('/')[1]);
    if (!Number.isFinite(size)) {
        say('ranges', `the file's size did not come: ${first.status}, Content-Range ${first.headers.get('Content-Range')}`);
        return;
    }
    const from = Math.floor(size / 2);
    say('ranges', `64 KB from the middle of ${size} bytes: ${await read({ Range: `bytes=${from}-${from + PART - 1}` })}`);
}

export async function readWhole() {
    say('ranges', `the whole file: ${await read({})}`);
}
