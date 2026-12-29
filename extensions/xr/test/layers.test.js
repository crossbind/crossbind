import assert from 'node:assert/strict';
import test from 'node:test';
import { Scene } from 'three';
import { XR } from '@crossbind/extension-xr';
import { panelFromCanvas } from '@crossbind/extension-xr/layers';
import { panelLayers } from '../layers-web.js';
import { sessionFor } from '../session.js';
import { startWeb } from '../web.js';

function panel() {
    const data = new Uint8ClampedArray([200, 0, 0, 128, 0, 50, 0, 255]);
    return panelFromCanvas({
        width: 1, height: 2,
        getContext: () => ({ getImageData: () => ({ data }) }),
    }, { id: 'status', size: [0.2, 0.4] });
}

function install(t, name, value) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { configurable: true, value });
    t.after(() => {
        if (previous) Object.defineProperty(globalThis, name, previous);
        else delete globalThis[name];
    });
}

function runtime(t, enabledFeatures) {
    const session = new EventTarget();
    const base = {}, existing = {};
    const layers = [], writes = [], requests = [];
    const binding = {
        createQuadLayer(init) {
            const layer = { init, needsRedraw: true, destroy: t.mock.fn() };
            layers.push(layer);
            return layer;
        },
        getSubImage: () => ({ colorTexture: 'borrowed' }),
    };
    Object.assign(session, {
        inputSources: [], enabledFeatures, renderState: { layers: [base, existing] },
        updateRenderState(state) { this.renderState = state; },
        async end() { this.dispatchEvent(new Event('end')); },
    });
    const gl = {
        TEXTURE_BINDING_2D: 1,
        getParameter: k => k === 1 ? 'previous' : 4, bindBuffer() {}, pixelStorei() {},
        bindTexture(type, value) { this.bound = value; },
        texSubImage2D(...args) { writes.push(args.at(-1)); },
    };
    let renderer;
    class Renderer {
        constructor() {
            renderer = this;
            this.domElement = { remove() {}, removeEventListener() {} };
            this.xr = {
                setSession() {}, getReferenceSpace: () => ({}), getBaseLayer: () => base,
                getBinding: () => binding,
            };
        }
        getContext() { return gl; }
        setAnimationLoop(frame) { this.frame = frame; }
        render(scene) { this.scene = scene; }
        dispose() { this.disposed = true; }
        forceContextLoss() {}
    }
    install(t, 'document', {});
    install(t, 'navigator', { xr: {
        async requestSession(mode, { optionalFeatures }) { requests.push(optionalFeatures); return session; },
    } });
    install(t, 'XRRigidTransform', class {
        constructor(position, rotation) { this.position = position; this.rotation = rotation; }
    });
    return {
        get renderer() { return renderer; },
        base, existing, writes, requests, gl, session, layers, binding, Renderer,
        start: options => sessionFor({ mode: 'immersive-vr', backend: 'web', ...options },
            (settings, events) => startWeb(settings, events, Renderer)),
    };
}

test('WebGL panels preserve the active render state and upload only on requested redraws', async t => {
    const xr = runtime(t, ['layers']);
    const session = await xr.start({ layers: [panel()] });
    assert.deepEqual(xr.requests, [['layers']]);
    assert.ok(session.compositionLayers);
    const [layer] = xr.layers;
    assert.equal(layer.init.width, 0.2);
    assert.equal(layer.init.transform.position.y, 1.6);
    assert.deepEqual(xr.session.renderState.layers, [xr.base, xr.existing, layer]);
    xr.renderer.frame(1, {});
    layer.needsRedraw = false;
    xr.renderer.frame(2, {});
    assert.deepEqual(xr.writes, [new Uint8Array([0, 50, 0, 255, 100, 0, 0, 128])]);
    assert.equal(xr.gl.bound, 'previous');
    const added = {};
    xr.session.renderState.layers.push(added);
    await session.end();
    assert.equal(session.compositionLayers, false);
    assert.deepEqual(xr.session.renderState.layers, [xr.base, xr.existing, added]);
    assert.equal(layer.destroy.mock.callCount(), 1);
    assert.ok(xr.renderer.disposed);
});

test('partial layer allocation releases borrowed objects without replacing other layers', async t => {
    const xr = runtime(t, ['layers']);
    const create = xr.binding.createQuadLayer;
    xr.binding.createQuadLayer = init => {
        if (xr.layers.length) throw new Error('too many layers');
        return create(init);
    };
    const session = await xr.start({ layers: [panel(), { ...panel(), id: 'extra' }] });
    assert.equal(session.compositionLayers, false);
    assert.deepEqual(xr.session.renderState.layers, [xr.base, xr.existing]);
    assert.equal(xr.layers[0].destroy.mock.callCount(), 1);
    xr.renderer.frame(1, {});
    assert.equal(xr.renderer.scene.children.filter(node => node.material?.map?.isDataTexture).length, 2);
    await session.end();
    assert.equal(xr.layers[0].destroy.mock.callCount(), 1);
});

test('a compositor unsupported at startup or lost on redraw falls back to scene planes', async t => {
    const xr = runtime(t, []);
    const first = await xr.start({ layers: [panel()] });
    assert.equal(first.compositionLayers, false);
    xr.renderer.frame(1, {});
    const plane = xr.renderer.scene.children.find(node => node.material?.map?.isDataTexture);
    assert.ok(plane && plane.material.map.flipY);
    const dispose = t.mock.method(plane.material.map, 'dispose');
    await first.end();
    assert.equal(dispose.mock.callCount(), 1);

    const scene = new Scene();
    xr.session.enabledFeatures = ['layers'];
    xr.binding.getSubImage = () => { throw new Error('layer lost'); };
    const second = panelLayers(xr.session, xr.renderer, scene, [panel()]);
    assert.ok(second.active);
    second.draw({});
    assert.equal(second.active, false);
    assert.deepEqual(xr.session.renderState.layers, [xr.base, xr.existing]);
    assert.equal(scene.children.length, 1);
    second.dispose();
    assert.equal(scene.children.length, 0);
});

test('native startup borrows no live user buffers and reports the actual composition mode', async t => {
    const done = Promise.withResolvers();
    let received;
    install(t, '__crossbind_page_api', {
        takesMessages: true,
        app(name, options, { onMessage }) {
            if (name === 'openxr.end') return done.resolve();
            assert.equal(name, 'openxr.start');
            received = options.panels;
            onMessage({ session: 'test', compositionLayers: true });
            return done.promise;
        },
    });
    const source = panel();
    const running = XR.start({ backend: 'native', layers: [source] });
    source.pixels.fill(0);
    source.size[0] = 0.8;
    const session = await running;
    assert.equal(session.compositionLayers, true);
    assert.equal(received[0].pixels[0], 200);
    assert.equal(received[0].size[0], 0.2);
    await session.end();
});

test('panel dimensions, layout and byte limits fail before requesting a session', async () => {
    await assert.rejects(XR.start({ layers: [panel(), panel()] }), /unique/);
    await assert.rejects(XR.start({ layers: Array(5).fill(panel()) }), /four/);
    await assert.rejects(XR.start({ layers: [{ ...panel(), width: 2049 }] }), /pixel/);
    await assert.rejects(XR.start({ layers: [{ ...panel(), pixels: new Uint8Array(4) }] }), /RGBA8/);
    await assert.rejects(XR.start({ layers: [{ ...panel(), size: [0, 1] }] }), /size/);
});
