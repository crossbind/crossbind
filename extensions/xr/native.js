import { invoke } from '@crossbind/core-app-page';

// The runtime can still lose the headset between xrGetSystem and session creation.
export async function supportsNative({ handTracking = false, passthrough = false } = {}) {
    try {
        return await invoke('openxr.supported', { handTracking, passthrough }) === true;
    } catch {
        return false;
    }
}

// Keep the start call open until the render thread exits. The host cancels it
// when this page goes away, including on navigation and development reloads.
export function startNative({ handTracking = false, passthrough = false, layers }, { onSelect, onEnd, onError }) {
    return new Promise((resolve, reject) => {
        let session, pending, shift, busy = false, ending = false, ended = false;

        // Bound the queue at one in-flight update and one latest snapshot.
        // The render thread draws its last accepted scene between edits.
        async function flush() {
            busy = true;
            while (pending && !ending && !ended) {
                const scene = pending;
                pending = undefined;
                try {
                    await invoke('openxr.render', { session, scene });
                } catch (error) {
                    if (!ended && !ending) onError(error);
                }
            }
            busy = false;
        }

        function render(snapshot) {
            let total = 0;
            for (const object of snapshot.objects) {
                if (object.type !== 'text') continue;
                total += object.text.length;
                if (/[^ -~]/.test(object.text) || total > 4096) {
                    throw new TypeError('xr: native labels require printable ASCII and at most 4096 characters per scene');
                }
            }
            pending = snapshot;
            if (!busy) void flush();
        }

        // The headset has a clock of its own. Tell its frames in the page's.
        async function frame() {
            const time = await invoke('openxr.frame', { session });
            if (typeof time !== 'number') return null;
            shift ??= performance.now() - time;
            return time + shift;
        }

        async function end() {
            if (ended) return;
            ending = true;
            try {
                await invoke('openxr.end', { session });
            } catch (error) {
                if (ended) return;
                ending = false;
                if (pending && !busy) void flush();
                throw error;
            }
            await finished;
        }

        function finish(error) {
            ended = true;
            pending = undefined;
            if (!session) {
                reject(error ?? new Error('xr: native session ended before startup'));
                return;
            }
            if (error) onError(error);
            onEnd();
        }

        const finished = invoke('openxr.start', { handTracking, passthrough, ...(layers?.length && { panels: layers }) }, {
            onMessage(message) {
                if (ended || ending) return;
                if (message.session && !session) {
                    session = message.session;
                    resolve({ render, frame, end, compositionLayers: message.compositionLayers === true });
                } else if (session && typeof message.select === 'string') {
                    onSelect(message.select);
                }
            },
        }).then(() => finish(), finish);
    });
}
