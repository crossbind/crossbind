import { msg, t } from './i18n/index.js';
import { ENDED } from './relay.js';

// The picture of Learn's camera step, the page's own (relay.js names it `camera`): the camera asked for, one frame drawn
// to a canvas of 640 by 480 at most, its ratio kept, and its width, its height and its RGBA bytes given. The stream's
// tracks stop before that, and wherever anything after the camera came throws or the run ends meanwhile. Nothing is
// shown or kept, and the page reads nothing of the picture. Plain logic over what it is given, so Node tests it.

export const MOST = Object.freeze({ width: 640, height: 480 });
export const NO_CAMERA = msg('This device has no camera.');
// A snap sees no camera until its user connects it: the web view then answers as on a computer without one.
export const NO_CAMERA_IN_SNAP = msg('No camera found. If this computer has one, run this in a terminal and open crossbind Lab again: {command}');
export const ALLOW_IN_SNAP = 'sudo snap connect crossbind-lab:camera';
export const CAMERA_OFF = msg('The camera is off for crossbind Lab in the system’s settings.');
export const NO_PICTURE = msg('The camera gave no picture.');
// How long a camera has for its first frame: the slowest measured came 1.5 s after the stream, this Mac's FaceTime
// camera starting, and the others' in 0.05 to 0.19 s; one that gives none in 10 s gives none.
export const FRAME_MS = 10000;
// How long after its first frame the picture is taken: this Mac's FaceTime camera, started cold, gave a first frame of
// mean light 6 of 255, then 28 at 0.25 s, 75 at 0.5 s, 121 at 1 s and 141 at 2 s; started again, 127 at once. The
// other cameras measured gave a lit first frame. So the picture is the frame 1 s after the first, about 2.5 s after the
// stream on a cold camera: by the time alone, never by the picture's light, which the page does not read.
export const LIGHT_MS = 1000;
// How long after a drawing that drew nothing the next one comes.
const AGAIN_MS = 100;
// What a web view answers where there is no camera: Chromium's NotFoundError, WebKitGTK's OverconstrainedError.
const NONE = new Set(['NotFoundError', 'OverconstrainedError']);

export function sizeOf(width, height) {
    const scale = Math.min(1, MOST.width / width, MOST.height / height);
    return { width: Math.round(width * scale), height: Math.round(height * scale) };
}

// snapd mounts a snap there, by the folder of the app's own files (app.paths()).
export const isSnap = ({ resources }) => resources.startsWith('/snap/');

// How the web view of Meta's headsets names itself. Their front camera shows the user's avatar, the rear one the room.
export const isHeadset = (userAgent) => userAgent.includes(' VR Safari/');

async function wordsOf(error, isInSnap) {
    if (NONE.has(error?.name)) return await isInSnap() ? t(NO_CAMERA_IN_SNAP, { command: ALLOW_IN_SNAP }) : t(NO_CAMERA);
    if (error?.name === 'NotAllowedError') return t(CAMERA_OFF);
    return error?.message || String(error);
}

// A promise that rejects as the run ends, whatever it waits for.
function untilEnded(promise, ended) {
    return new Promise((resolve, reject) => {
        const stop = () => reject(new Error(ENDED));
        if (ended.aborted) stop();
        ended.addEventListener('abort', stop, { once: true });
        promise.then(resolve, reject).finally(() => ended.removeEventListener('abort', stop));
    });
}

// The video's first frame, played: refused in words where none comes in FRAME_MS.
function firstFrame(video) {
    let timer;
    const late = new Promise((resolve, reject) => {
        timer = setTimeout(() => reject(new Error(t(NO_PICTURE))), FRAME_MS);
    });
    const shown = video.play().then(() => new Promise((resolve) => {
        if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(() => resolve());
        else if (video.readyState >= 2) resolve();
        else video.addEventListener('loadeddata', () => resolve(), { once: true });
    }));
    return Promise.race([shown, late]).finally(() => clearTimeout(timer));
}

const waited = (ms, ended) => untilEnded(new Promise((done) => { setTimeout(done, ms); }), ended);

// The video's frame as RGBA bytes, drawn again while the canvas stays transparent, which no camera's frame is: on a slow
// computer WebKitGTK told of a first frame and drew nothing of it 1 s later.
async function bytesOf(video, context, { width, height }, ended) {
    for (let left = FRAME_MS; left > 0; left -= AGAIN_MS) {
        context.drawImage(video, 0, 0, width, height);
        const { data } = context.getImageData(0, 0, width, height);
        if (data[3] > 0) return data;
        await waited(AGAIN_MS, ended);
    }
    throw new Error(t(NO_PICTURE));
}

async function drawn(stream, make, ended) {
    const video = make('video');
    video.muted = true;
    video.playsInline = true;
    video.srcObject = stream;
    try {
        await untilEnded(firstFrame(video), ended);
        await waited(LIGHT_MS, ended);
        const { width, height } = sizeOf(video.videoWidth, video.videoHeight);
        const canvas = make('canvas');
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext('2d', { willReadFrequently: true });
        const data = await bytesOf(video, context, { width, height }, ended);
        return { width, height, data: new Uint8Array(data.buffer, data.byteOffset, data.byteLength) };
    } finally {
        video.pause();
        video.srcObject = null;
    }
}

// One picture of the camera: `mediaDevices` the page's, `make(tag)` an element of the page's document, `ended` a signal
// that aborts as the run ends, `isInSnap()` whether the app runs from a snap, `isOnHeadset` whether on a headset.
export async function takePicture({ mediaDevices, make, ended, isInSnap = async () => false, isOnHeadset = false }) {
    if (!mediaDevices?.getUserMedia) throw new Error(t(NO_CAMERA));
    let stream;
    try {
        stream = await mediaDevices.getUserMedia({ video: isOnHeadset ? { facingMode: 'environment' } : true });
    } catch (error) {
        throw new Error(await wordsOf(error, isInSnap), { cause: error });
    }
    const stop = () => stream.getTracks().forEach((track) => track.stop());
    ended.addEventListener('abort', stop, { once: true });
    try {
        if (ended.aborted) throw new Error(ENDED);
        const picture = await drawn(stream, make, ended);
        if (ended.aborted) throw new Error(ENDED);
        return picture;
    } finally {
        stop();
        ended.removeEventListener('abort', stop);
    }
}
