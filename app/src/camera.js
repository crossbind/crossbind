import { ENDED } from './relay.js';

// The picture of Learn's camera step, the page's own (relay.js names it `camera`): the camera asked for, one frame drawn
// to a canvas of 640 by 480 at most, its ratio kept, and its width, its height and its RGBA bytes given. The stream's
// tracks stop before that, and wherever anything after the camera came throws or the run ends meanwhile. Nothing is
// shown or kept, and the page reads nothing of the picture. Plain logic over what it is given, so Node tests it.

export const MOST = Object.freeze({ width: 640, height: 480 });
export const NO_CAMERA = 'This device has no camera.';
export const CAMERA_OFF = 'The camera is off for crossbind in the system’s settings.';
// What a web view answers where there is no camera: Chromium's NotFoundError, WebKitGTK's OverconstrainedError.
const NONE = new Set(['NotFoundError', 'OverconstrainedError']);

export function sizeOf(width, height) {
    const scale = Math.min(1, MOST.width / width, MOST.height / height);
    return { width: Math.round(width * scale), height: Math.round(height * scale) };
}

function wordsOf(error) {
    if (NONE.has(error?.name)) return NO_CAMERA;
    if (error?.name === 'NotAllowedError') return CAMERA_OFF;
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

async function drawn(stream, make, ended) {
    const video = make('video');
    video.muted = true;
    video.playsInline = true;
    video.srcObject = stream;
    try {
        await untilEnded(video.play(), ended);
        await untilEnded(new Promise((resolve) => {
            if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(() => resolve());
            else if (video.readyState >= 2) resolve();
            else video.addEventListener('loadeddata', () => resolve(), { once: true });
        }), ended);
        const { width, height } = sizeOf(video.videoWidth, video.videoHeight);
        const canvas = make('canvas');
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext('2d', { willReadFrequently: true });
        context.drawImage(video, 0, 0, width, height);
        const { data } = context.getImageData(0, 0, width, height);
        return { width, height, data: new Uint8Array(data.buffer, data.byteOffset, data.byteLength) };
    } finally {
        video.pause();
        video.srcObject = null;
    }
}

// One picture of the camera: `mediaDevices` the page's, `make(tag)` an element of the page's document, `ended` a signal
// that aborts as the run ends.
export async function takePicture({ mediaDevices, make, ended }) {
    if (!mediaDevices?.getUserMedia) throw new Error(NO_CAMERA);
    let stream;
    try {
        stream = await mediaDevices.getUserMedia({ video: true });
    } catch (error) {
        throw new Error(wordsOf(error), { cause: error });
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
