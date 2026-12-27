import { Children, createContext, createElement, useContext, useLayoutEffect, useRef, useState } from 'react';
import * as xr from './index.js';

const SceneContext = createContext(null);

export function XR({ children, options, autoStart = false, className, disabled,
    enterLabel = 'Enter VR', exitLabel = 'Leave VR', ...callbacks }) {
    if (useContext(SceneContext)) throw new TypeError('xr: XR cannot be nested');
    if (autoStart && options?.mode !== 'preview' && options?.backend !== 'native') {
        throw new TypeError('xr: autoStart requires preview mode or an explicit native backend');
    }
    const [scene] = useState(() => new xr.Scene());
    const [state, setState] = useState('idle');
    const [error, setError] = useState(null);
    const current = useRef(null);
    const events = useRef(callbacks);
    useLayoutEffect(() => { events.current = callbacks; });

    function fail(reason) {
        if (events.current.onError) events.current.onError(reason);
        else setError(String(reason?.message ?? reason));
    }

    function detach(run) {
        current.current = null;
        for (const unsubscribe of run.listeners) unsubscribe();
    }

    function ended(run) {
        if (current.current !== run) return;
        detach(run);
        setState('idle');
        events.current.onEnd?.();
    }

    async function start() {
        if (current.current) return;
        const run = { listeners: [] };
        current.current = run;
        setState('starting');
        setError(null);
        try {
            // Request immersive access on the click stack, before yielding to React or the browser.
            const session = await xr.XR.start(options);
            if (current.current !== run) {
                await session.end().catch(console.error);
                return;
            }
            run.session = session;
            run.listeners.push(session.onEnd(() => ended(run)));
            run.listeners.push(session.onError(fail));
            run.listeners.push(session.onSelect(event => events.current.onSelect?.(event)));
            if (session.backend === 'web' || events.current.onFrame) {
                run.listeners.push(session.onFrame(time => events.current.onFrame?.(time, scene)));
            }
            session.render(scene);
            if (current.current !== run) return;
            setState('active');
            events.current.onStart?.(session, scene);
        } catch (reason) {
            if (current.current !== run) return;
            detach(run);
            run.session?.end().catch(console.error);
            setState('idle');
            fail(reason);
        }
    }

    async function stop() {
        const run = current.current;
        if (!run?.session || run.ending) return;
        run.ending = true;
        setState('ending');
        try {
            await run.session.end();
            ended(run);
        } catch (reason) {
            if (current.current !== run) return;
            run.ending = false;
            setState('active');
            fail(reason);
        }
    }

    useLayoutEffect(() => {
        let disposed = false;
        setState('idle');
        setError(null);
        // StrictMode can mount and immediately dispose a preview before it is displayed.
        if (autoStart) queueMicrotask(() => { if (!disposed) start(); });
        return () => {
            disposed = true;
            const run = current.current;
            if (!run) return;
            detach(run);
            if (!run.ending) run.session?.end().catch(console.error);
        };
    }, [autoStart, options?.mode, options?.canvas, options?.backend, options?.handTracking, options?.passthrough]);

    const active = state === 'active' || state === 'ending';
    return createElement(SceneContext.Provider, { value: scene },
        children,
        !autoStart && createElement('button', {
            type: 'button', className, 'data-state': state,
            disabled: state === 'starting' || state === 'ending' || (!active && disabled),
            onClick: active ? stop : start,
        }, active ? exitLabel : enterLabel),
        error && createElement('span', { role: 'alert' }, error));
}

function useNode(Type, { id, ...props }) {
    const scene = useContext(SceneContext);
    const entry = useRef(null);
    if (!scene) throw new TypeError('xr: scene objects must be children of XR');
    useLayoutEffect(() => {
        const node = new Type({ id, ...props });
        scene.add(node);
        entry.current = { node, props };
        return () => scene.remove(node);
    }, [scene, Type, id]);
    // Keep object identity for selection, and leave transforms driven by the simulation alone.
    useLayoutEffect(() => {
        const previous = entry.current;
        for (const key of Object.keys(props)) {
            const value = props[key];
            const old = previous.props[key];
            if (value === old) continue;
            if (Array.isArray(value) && Array.isArray(old) &&
                value.length === old.length && value.every((item, i) => item === old[i])) continue;
            previous.node[key] = value;
        }
        previous.props = props;
    });
    return null;
}

export function Box({ id, position, rotation, color, size, onSelect }) {
    return useNode(xr.Box, { id, position, rotation, color, size, onSelect });
}

export function Text({ id, position, rotation, color, size, onSelect, children }) {
    const parts = Children.toArray(children);
    if (parts.some(part => typeof part !== 'string' && typeof part !== 'number')) {
        throw new TypeError('xr: Text children must be strings or numbers');
    }
    return useNode(xr.Text, { id, position, rotation, color, size, onSelect, text: parts.join('') });
}

export function Sky({ id, color }) {
    return useNode(xr.Sky, { id, color });
}
