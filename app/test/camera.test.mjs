import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
    CAMERA_OFF, FRAME_MS, LIGHT_MS, MOST, NO_CAMERA, NO_PICTURE, isHeadset, isSnap, sizeOf, takePicture,
} from '../src/camera.js';
import { ENDED } from '../src/relay.js';

// A made-up camera: its stream's tracks, each ended once stopped, and the page's elements it is drawn with: a video of
// the camera's size, whose frames come at the times `frames` gives, each with its light, from its play() on, none where
// `frame` is false; and a canvas that gives the bytes of what it was asked for, each pixel opaque and of the light drawn,
// or transparent where nothing was: the web view draws the video from `drawsFrom` ms after its play() on.
function camera({
    width = 1920, height = 1080, play = () => Promise.resolve(), draw = null, frame = true, frames = [[0, 0]], drawsFrom = 0,
} = {}) {
    const tracks = [{ readyState: 'live', stop() { this.readyState = 'ended'; } }];
    const made = [];
    const make = (tag) => {
        made.push(tag);
        if (tag === 'video') {
            const video = {
                videoWidth: width, videoHeight: height, light: null, isDrawable: false, pause() {},
                play: () => {
                    setTimeout(() => { video.isDrawable = true; }, drawsFrom);
                    if (frame) frames.forEach(([at, light]) => setTimeout(() => { video.light = light; }, at));
                    return play();
                },
                requestVideoFrameCallback: (call) => frame && setTimeout(call, frames[0][0]),
            };
            return video;
        }
        let drawn = null;
        return {
            getContext: () => ({
                drawImage(video) { if (video.isDrawable) drawn = video.light; },
                getImageData: (x, y, w, h) => {
                    if (draw) draw();
                    return { data: new Uint8ClampedArray(w * h * 4).map((byte, at) => (drawn === null ? 0 : at % 4 === 3 ? 255 : drawn)) };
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

test('a headset gives the picture of its rear camera, the room, and any other device that of its default one', async () => {
    const quest = 'Mozilla/5.0 (Linux; Android 14; Quest 3 Build/UP1A.231005.007.A1; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/156.0.8078.47 VR Safari/537.36';
    const phone = 'Mozilla/5.0 (Linux; Android 16; Pixel 9 Build/BP2A.250605.031; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/156.0.8078.47 Mobile Safari/537.36';
    for (const [userAgent, video] of [[quest, { facingMode: 'environment' }], [phone, true]]) {
        const made = camera();
        const asked = [];
        const mediaDevices = { getUserMedia: async (constraints) => { asked.push(constraints); return made.stream; } };
        await takePicture({ mediaDevices, make: made.make, ended: live().signal, isOnHeadset: isHeadset(userAgent) });
        assert.deepEqual(asked, [{ video }]);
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
    assert.equal(CAMERA_OFF, 'The camera is off for crossbind Lab in the system’s settings.');
});

test('in a snap, which sees no camera until its user allows it, no camera is told with the command that does', async () => {
    const make = () => assert.fail('nothing is drawn');
    const taken = (error) => takePicture({ mediaDevices: refusing(error), make, ended: live().signal, isInSnap: async () => true });
    const words = 'No camera found. If this computer has one, run this in a terminal and open crossbind Lab again: sudo snap connect crossbind-lab:camera';
    await assert.rejects(taken(named('OverconstrainedError', 'Invalid constraint')), { message: words });
    await assert.rejects(taken(named('NotAllowedError', 'Permission denied')), { message: CAMERA_OFF });
});

test("the app runs from a snap where its own files lie in snapd's folder", () => {
    assert.equal(isSnap({ resources: '/snap/crossbind-lab/x1/app' }), true);
    for (const resources of ['/usr/lib/crossbind-lab', '/home/ada/snap/crossbind-lab', 'C:\\Program Files\\crossbind Lab', '']) assert.equal(isSnap({ resources }), false);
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

test("the picture is the frame LIGHT_MS after the first, as a cold camera's light comes, timed and never read", async (t) => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const turn = () => new Promise((done) => { setImmediate(done); });
    // This Mac's FaceTime camera started cold: its first frame 1.47 s after play(), then its light as measured.
    const first = 1470;
    const made = camera({ frames: [[first, 6], [first + 250, 28], [first + 500, 75], [first + LIGHT_MS, 121], [first + 2000, 141]] });
    let picture = null;
    const taking = takePicture({ mediaDevices: devices(made.stream), make: made.make, ended: live().signal }).then((answer) => { picture = answer; });
    await turn();
    t.mock.timers.tick(first);
    await turn();
    t.mock.timers.tick(LIGHT_MS - 1);
    await turn();
    assert.ok(picture === null, `taken before ${LIGHT_MS} ms after the first frame, of light ${picture?.data[0]}`);
    t.mock.timers.tick(1);
    await turn();
    await taking;
    assert.equal(picture.data[0], 121, 'not the frame 1 s after the first');
    assert.ok(made.isStopped());
    assert.equal(LIGHT_MS, 1000);
});

test('a video the web view draws nothing of yet is drawn again until it does, and refused in words where it never does', async (t) => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const pass = async (ms) => {
        for (let left = ms; left > 0; left -= 50) {
            t.mock.timers.tick(50);
            await new Promise((done) => { setImmediate(done); });
        }
    };
    const slow = camera({ frames: [[0, 90]], drawsFrom: LIGHT_MS + 700 });
    const taking = takePicture({ mediaDevices: devices(slow.stream), make: slow.make, ended: live().signal });
    await pass(LIGHT_MS + 1500);
    assert.deepEqual([...(await taking).data.slice(0, 4)], [90, 90, 90, 255]);
    assert.ok(slow.isStopped());

    const never = camera({ drawsFrom: 10 * FRAME_MS });
    const refused = assert.rejects(takePicture({ mediaDevices: devices(never.stream), make: never.make, ended: live().signal }), { message: NO_PICTURE });
    await pass(LIGHT_MS + FRAME_MS + 500);
    await refused;
    assert.ok(never.isStopped(), 'a video that is never drawn left the camera running');
});
