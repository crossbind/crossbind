import assert from 'node:assert/strict';
import test from 'node:test';
import { Matrix4 } from 'three';
import { Box, Scene, Sky, Text, XR } from '@crossbind/extension-xr';
import { sessionFor } from '../session.js';
import { startWeb } from '../web.js';

// Use Three's real transforms, materials, textures, camera and raycaster. Only the headset, canvas
// and GL context are substituted so these tests run without a browser or headset in CI.
function browser(t) {
    class Canvas extends EventTarget {
        clientWidth = 800;
        clientHeight = 400;
        getBoundingClientRect() { return { left: 10, top: 20, width: this.clientWidth, height: this.clientHeight }; }
        getContext() { return { fillText() {} }; }
        click(x, y) { this.dispatchEvent(Object.assign(new Event('click'), { clientX: x, clientY: y })); }
        remove() { this.removed = true; }
    }
    const headset = new EventTarget();
    const floor = {};
    headset.inputSources = [{ targetRaySpace: 'left' }, { targetRaySpace: 'right' }];
    let renderer;
    class Renderer {
        constructor({ canvas }) {
            this.domElement = canvas ?? new Canvas();
            this.xr = {
                getReferenceSpace: () => floor,
                async setSession(session) {
                    assert.equal(session, headset);
                    if (headset.error) throw headset.error;
                },
            };
            renderer = this;
        }
        setAnimationLoop(fn) { this.frame = fn; }
        setSize(w, h) { this.size = [w, h]; }
        render(scene, camera) { this.scene = scene; this.camera = camera; }
        dispose() { this.disposed = true; }
        forceContextLoss() { this.lost = true; }
    }
    const requests = [];
    const xr = {
        async isSessionSupported(mode) { return mode === 'immersive-vr'; },
        async requestSession(...args) { requests.push(args); return headset; },
    };
    headset.end = async () => { headset.dispatchEvent(new Event('end')); };
    const document = { createElement: () => new Canvas() };
    for (const [key, value] of Object.entries({ navigator: { xr }, document })) {
        const previous = Object.getOwnPropertyDescriptor(globalThis, key);
        Object.defineProperty(globalThis, key, { configurable: true, value });
        t.after(() => {
            if (previous) Object.defineProperty(globalThis, key, previous);
            else delete globalThis[key];
        });
    }
    return {
        xr, requests, floor, headset, canvas: new Canvas(),
        get renderer() { return renderer; },
        start: options => sessionFor({ backend: 'web', mode: 'immersive-vr', ...options },
            (settings, handlers) => startWeb(settings, handlers, Renderer)),
    };
}

test('requests immersive access within the user gesture and preserves browser denial', async t => {
    const { xr } = browser(t);
    assert.equal(await XR.isSupported(), true);
    xr.isSessionSupported = async () => { throw new Error('Denied'); };
    assert.equal(await XR.isSupported(), false);
    let requested = false;
    xr.requestSession = async () => { requested = true; throw new Error('Denied'); };
    const pending = XR.start();
    assert.equal(requested, true);
    await assert.rejects(pending, /Denied/);
});

test('preview availability requires an actual WebGL 2 context and releases the probe', async t => {
    browser(t);
    let released = false;
    const options = { mode: 'preview' };
    document.createElement = () => ({ getContext: () => null });
    assert.equal(await XR.isSupported(options), false);
    document.createElement = () => ({
        getContext: name => name === 'webgl2' && {
            getExtension: () => ({ loseContext() { released = true; } }),
        },
    });
    assert.equal(await XR.isSupported(options), true);
    assert.ok(released);
});

test('leaving VR while the renderer module loads never creates a GL context', async t => {
    const page = browser(t);
    const starting = page.start();
    await Promise.resolve();
    await page.headset.end();
    await assert.rejects(starting, /ended during setup/);
    assert.equal(page.renderer, undefined);
});

test('preview fits its supplied canvas, picks the nearest mesh, and disposes replaced text resources', async t => {
    const page = browser(t);
    const { canvas } = page;
    const session = await page.start({ mode: 'preview', canvas });
    assert.equal(page.requests.length, 0);
    const { renderer } = page;
    const box = new Box({ id: 'far', position: [0, 1.6, -4] });
    const front = new Box({ id: 'near' });
    const label = new Text({ id: 'title', text: 'Hi', position: [0, 2.5, -3] });
    const scene = new Scene().add(box, front, label, new Sky());
    const hits = [];
    session.onSelect(({ target }) => hits.push(target?.id));
    session.render(scene);
    renderer.frame(10);
    assert.equal(renderer.camera.aspect, 2);
    assert.equal(renderer.scene.background.getHexString(), '87ceeb');
    const textMesh = renderer.scene.getObjectByName('title');
    const texture = textMesh.material.map;
    let disposals = 0;
    texture.addEventListener('dispose', () => disposals++);
    canvas.click(410, 220);
    canvas.click(20, 30);
    front.position = [2, 1.6, -2];
    label.color = 'red';
    renderer.frame(20);
    canvas.click(410, 220);
    assert.deepEqual(hits, ['near', undefined, 'far']);
    assert.equal(textMesh.material.map, texture);
    canvas.clientWidth = 400;
    label.text = 'Changed';
    renderer.frame(30);
    assert.equal(disposals, 1);
    assert.notEqual(textMesh.material.map, texture);
    assert.equal(renderer.camera.aspect, 1);
    assert.deepEqual(renderer.size, [400, 400]);
    textMesh.material.map.addEventListener('dispose', () => disposals++);
    scene.remove(label);
    renderer.frame(40);
    assert.equal(disposals, 2);
    assert.equal(renderer.scene.getObjectByName('title'), undefined);
    await session.end();
    assert.ok(renderer.disposed);
    assert.equal(renderer.frame, null);
    assert.ok(!renderer.lost && !canvas.removed);
});

test('headset selection uses the tracked controller pose and system exit releases the renderer', async t => {
    const page = browser(t);
    const session = await page.start({ handTracking: true });
    const { requests, renderer, headset, floor } = page;
    assert.deepEqual(requests, [['immersive-vr', { requiredFeatures: ['local-floor'], optionalFeatures: ['hand-tracking'] }]]);
    assert.equal(renderer.xr.enabled, true);
    const hits = [];
    const box = new Box({ onSelect: ({ target }) => hits.push(target) });
    session.render(new Scene().add(box));
    renderer.frame(10);
    assert.equal(renderer.scene, undefined);
    const frame = {
        getPose(space, reference) {
            assert.equal(reference, floor);
            return { transform: { matrix: new Matrix4().makeTranslation(space === 'left' ? -1 : 0, 1.6, 0).elements } };
        },
    };
    renderer.frame(20, frame);
    for (const inputSource of headset.inputSources) {
        headset.dispatchEvent(Object.assign(new Event('select'), { frame, inputSource }));
    }
    assert.deepEqual(hits, [box]);
    await headset.end();
    assert.ok(session.ended);
    assert.ok(renderer.lost && renderer.domElement.removed && renderer.disposed);
    assert.equal(renderer.frame, null);
    await session.end();
});

test('an unusable reference space releases a granted session and original error', async t => {
    const page = browser(t);
    let ended = false;
    page.headset.addEventListener('end', () => { ended = true; });
    page.headset.error = new Error('No floor');
    await assert.rejects(page.start(), /No floor/);
    assert.ok(ended);
    assert.ok(page.renderer.disposed);
});
