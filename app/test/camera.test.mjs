import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
    CAMERA_OFF, FRAME_MS, MOST, NO_CAMERA, NO_PICTURE, sizeOf, takePicture,
} from '../src/camera.js';
import { ENDED } from '../src/relay.js';

// A made-up camera: its stream's tracks, each ended once stopped, and the page's elements it is drawn with, a video of
// the camera's size, whose frame comes unless `frame` is false, and a canvas that gives the bytes of what it was asked
// for.
function camera({
    width = 1920, height = 1080, play = () => Promise.resolve(), draw = null, frame = true,
} = {}) {
    const tracks = [{ readyState: 'live', stop() { this.readyState = 'ended'; } }];
    const made = [];
    const make = (tag) => {
        made.push(tag);
        if (tag === 'video') {
            return {
                videoWidth: width, videoHeight: height, play, pause() {}, requestVideoFrameCallback: (call) => frame && setTimeout(call, 0),
            };
        }
        return {
            getContext: () => ({
                drawImage() {},
                getImageData: (x, y, w, h) => {
                    if (draw) draw();
                    return { data: new Uint8ClampedArray(w * h * 4) };
                },
            }),
        };
    };
    const isStopped = () => tracks.every((track) => track.readyState === 'ended');
    return {
        stream: { getTracks: () => tracks }, make, made, isStopped,
    };
}
const named = (name, message) => Object.assign(new Error(message), { name });
const devices = (answer) => ({ getUserMedia: async () => answer });
const refusing = (error) => ({ getUserMedia: async () => { throw error; } });
const live = () => new AbortController();
const settled = () => new Promise((done) => { setTimeout(done, 10); });

test('a picture is 640 by 480 at most, its own ratio kept, and a smaller one keeps its size', () => {
    assert.deepEqual(MOST, { width: 640, height: 480 });
    assert.deepEqual(sizeOf(1920, 1080), { width: 640, height: 360 });
    assert.deepEqual(sizeOf(4032, 3024), { width: 640, height: 480 });
    assert.deepEqual(sizeOf(480, 640), { width: 360, height: 480 });
    assert.deepEqual(sizeOf(320, 240), { width: 320, height: 240 });
});

test('the call answers its width, its height and four bytes a pixel, the tracks stopped before the answer', async () => {
    for (const [width, height, expected] of [[1920, 1080, [640, 360]], [320, 240, [320, 240]]]) {
        const made = camera({ width, height });
        const picture = await takePicture({ mediaDevices: devices(made.stream), make: made.make, ended: live().signal }).then((answer) => {
            assert.ok(made.isStopped(), 'the tracks ran as the answer came');
            return answer;
        });
        assert.deepEqual([picture.width, picture.height], expected);
        assert.ok(picture.data instanceof Uint8Array && !(picture.data instanceof Uint8ClampedArray));
        assert.equal(picture.data.length, expected[0] * expected[1] * 4);
        assert.deepEqual(Object.keys(picture).sort(), ['data', 'height', 'width']);
    }
});

test('no camera and a refusal of the system are told in their words, by the error the web view gives', async () => {
    const ended = live().signal;
    const make = () => assert.fail('nothing is drawn');
    await assert.rejects(takePicture({ mediaDevices: refusing(named('NotFoundError', 'Requested device not found')), make, ended }), { message: NO_CAMERA });
    await assert.rejects(takePicture({ mediaDevices: refusing(named('OverconstrainedError', 'Invalid constraint')), make, ended }), { message: NO_CAMERA });
    await assert.rejects(takePicture({ mediaDevices: refusing(named('NotAllowedError', 'Permission denied')), make, ended }), { message: CAMERA_OFF });
    await assert.rejects(takePicture({ mediaDevices: undefined, make, ended }), { message: NO_CAMERA });
    assert.equal(NO_CAMERA, 'This device has no camera.');
    assert.equal(CAMERA_OFF, 'The camera is off for crossbind in the system’s settings.');
});

test('what throws after the camera came stops its tracks', async () => {
    const drawing = camera({ draw: () => { throw new Error('the canvas gave no bytes'); } });
    await assert.rejects(takePicture({ mediaDevices: devices(drawing.stream), make: drawing.make, ended: live().signal }), { message: 'the canvas gave no bytes' });
    assert.ok(drawing.isStopped(), 'a failed drawing left the camera running');
    const playing = camera({ play: () => Promise.reject(named('NotAllowedError', 'play() is not allowed')) });
    await assert.rejects(takePicture({ mediaDevices: devices(playing.stream), make: playing.make, ended: live().signal }), { message: 'play() is not allowed' });
    assert.ok(playing.isStopped(), 'a video that did not play left the camera running');
});

test('a run that ends meanwhile gets no picture, and the camera stops: a stream that comes late, and one being drawn', async () => {
    const late = camera();
    let give;
    const asked = { getUserMedia: () => new Promise((resolve) => { give = resolve; }) };
    const run = live();
    const taking = takePicture({ mediaDevices: asked, make: late.make, ended: run.signal });
    await settled();
    run.abort();
    give(late.stream);
    await assert.rejects(taking, { message: ENDED });
    assert.ok(late.isStopped(), 'a stream that came after the run ended kept running');
    assert.deepEqual(late.made, [], 'a stream that came after the run ended was drawn');

    const drawing = camera({ play: () => new Promise(() => {}) });
    const second = live();
    const held = takePicture({ mediaDevices: devices(drawing.stream), make: drawing.make, ended: second.signal });
    await settled();
    assert.equal(drawing.isStopped(), false);
    second.abort();
    await assert.rejects(held, { message: ENDED });
    assert.ok(drawing.isStopped(), 'the run ended as its picture was being taken and the camera ran on');
});

test('a camera that gives no frame in its time is refused in words, its tracks stopped: a play() that never settles, a frame that never comes', async (t) => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const turn = () => new Promise((done) => { setImmediate(done); });
    for (const [what, made] of [['play() never settles', camera({ play: () => new Promise(() => {}) })], ['no frame comes', camera({ frame: false })]]) {
        const taking = takePicture({ mediaDevices: devices(made.stream), make: made.make, ended: live().signal });
        let isRefused = false;
        taking.catch(() => { isRefused = true; });
        await turn();
        t.mock.timers.tick(FRAME_MS - 1);
        await turn();
        assert.equal(isRefused || made.isStopped(), false, `${what}: refused before ${FRAME_MS} ms`);
        t.mock.timers.tick(1);
        await turn();
        assert.ok(isRefused, `${what}: not refused at ${FRAME_MS} ms`);
        await assert.rejects(taking, { message: NO_PICTURE }, what);
        assert.ok(made.isStopped(), `${what}: the camera ran on`);
    }
    assert.equal(NO_PICTURE, 'The camera gave no picture.');
});
