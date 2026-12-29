import { Scene, Sky } from './scene.js';

export async function sessionFor(options, start) {
    const { backend, mode } = options;
    const select = new Set(), frames = new Set(), ends = new Set(), errors = new Set();
    let scene, unwatch, dirty = false, ended = false, ending;
    const live = () => {
        if (ended || ending) throw new Error('xr: session ended');
    };
    function listen(set, fn) {
        live();
        if (typeof fn !== 'function') throw new TypeError('xr: expected a callback');
        set.add(fn);
        return () => { set.delete(fn); };
    }
    function report(error) {
        if (globalThis.reportError) globalThis.reportError(error);
        else console.error(error);
    }
    function fail(error) {
        if (!errors.size) report(error);
        for (const fn of errors) {
            try { fn(error); } catch (reason) { report(reason); }
        }
    }
    function call(fn, value) {
        try { fn(value); } catch (error) { fail(error); }
    }
    function stop() {
        if (ended) return;
        ended = true;
        unwatch?.();
        unwatch = scene = undefined;
        for (const fn of ends) call(fn);
        for (const set of [select, frames, ends, errors]) set.clear();
    }
    function flush() {
        if (!dirty || ended || ending) return;
        dirty = false;
        try { adapter.render(scene.snapshot()); } catch (error) { fail(error); }
    }
    function change() {
        if (dirty) return;
        dirty = true;
        // Native renders on its own thread. Send the edits from one JS turn together, never poll poses.
        if (backend === 'native') queueMicrotask(flush);
    }
    const adapter = await start(options, {
        onSelect(id) {
            if (ended || ending) return;
            const target = scene?.get(id) ?? null;
            if (target instanceof Sky) return;
            const event = { target };
            if (target?.onSelect) call(target.onSelect, event);
            for (const fn of select) call(fn, event);
        },
        onFrame(time) {
            if (ended || ending) return;
            for (const fn of frames) call(fn, time);
            flush();
        },
        onEnd: stop,
        onError: fail,
    });
    if (ended) throw new Error('xr: session ended during startup');

    return {
        backend, mode, canvas: adapter.canvas ?? null,
        get ended() { return ended; },
        get compositionLayers() { return !ended && adapter.compositionLayers === true; },
        render(next) {
            live();
            if (!(next instanceof Scene)) throw new TypeError('xr: render takes a Scene');
            adapter.render(next.snapshot());
            unwatch?.();
            scene = next;
            dirty = false;
            unwatch = scene.watch(change);
        },
        onSelect: fn => listen(select, fn),
        onEnd: fn => listen(ends, fn),
        onError: fn => listen(errors, fn),
        onFrame(fn) {
            if (backend === 'native') throw new Error('xr: onFrame requires the web backend');
            return listen(frames, fn);
        },
        startSimulation(simulation) {
            live();
            if (typeof simulation?.step !== 'function') throw new TypeError('xr: simulation must provide step(timeInMs)');
            let pending = false;
            function step(time) {
                if (pending) return;
                const result = simulation.step(time);
                if (result && typeof result.then === 'function') {
                    pending = true;
                    Promise.resolve(result).catch(error => { if (!ended) fail(error); }).finally(() => { pending = false; });
                }
            }
            if (backend === 'web') return listen(frames, step);
            // Native OpenXR controls its own display cadence. A slow page or async native call
            // skips simulation ticks without stalling the headset or accumulating bridge calls.
            let tick, active = true;
            const cancel = listen(ends, stopSimulation);
            function stopSimulation() {
                active = false;
                cancelAnimationFrame(tick);
                cancel();
            }
            function update(time) {
                if (!active || ended) return;
                if (!ending) call(step, time);
                if (active) tick = requestAnimationFrame(update);
            }
            tick = requestAnimationFrame(update);
            return stopSimulation;
        },
        end() {
            if (ended) return Promise.resolve();
            ending ??= Promise.resolve().then(() => adapter.end()).then(stop, error => {
                ending = undefined;
                flush();
                throw error;
            });
            return ending;
        },
    };
}
