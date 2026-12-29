export async function startWeb({ mode, canvas, handTracking, layers }, events, Renderer) {
    const immersive = mode === 'immersive-vr';
    if (immersive && !globalThis.navigator?.xr?.requestSession) {
        throw new Error('xr: WebXR is unavailable. Use HTTPS and a browser with immersive VR support.');
    }
    if (typeof document === 'undefined') throw new Error('xr: the web backend requires a browser');

    const session = immersive ? await navigator.xr.requestSession(mode, {
        requiredFeatures: ['local-floor'],
        optionalFeatures: [...(handTracking ? ['hand-tracking'] : []), ...(layers?.length ? ['layers'] : [])],
    }) : null;

    // Keep WebGL out of native startup. The user may leave VR while this chunk loads.
    let ended = false;
    const stop = () => { ended = true; };
    session?.addEventListener('end', stop);
    try {
        const { openRenderer } = await import('./renderer.js');
        if (ended) throw new Error('xr: session ended during setup');
        return openRenderer(session, canvas, events, Renderer, layers);
    } catch (error) {
        if (session && !ended) await session.end().catch(() => {});
        throw error;
    } finally {
        session?.removeEventListener('end', stop);
    }
}
