import { local } from './storage.js';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { appSource } from '../../../signing-kit/shared/app-source.js';
import { holds } from './holds.js';
import { release } from './release.js';

const PAUSE = 350;
const PATIENCE = 4000;
// The frame itself comes over the network.
const ARRIVAL = 15_000;
export const held = holds(local());

// An app running in the snapshot host's frame (worker/app-frame.js), which holds no account and has no network. The frame
// says when it is there and what went wrong in the app; a page of the app follows its files once typing stops. `turn`
// starts it over with nothing stored.
export default function LiveView({ project, frame, files, title, turn = 0, onProblem, onStuck, onAnswer, ...rest }) {
    const element = useRef(null);
    const [isReady, setIsReady] = useState(false);
    const asked = useRef({ turn });
    const page = useMemo(() => appSource(files), [files['index.html'], files['style.css'], files['main.js']]);
    const tell = useRef({});
    tell.current = { onProblem, onStuck, onAnswer };

    const wait = (time) => {
        clearTimeout(asked.current.timer);
        asked.current.timer = setTimeout(() => {
            asked.current.isStuck = true;
            tell.current.onStuck?.();
            release();
        }, time);
    };

    // Before the browser draws: a frame out of the cache is ready sooner than an effect after it would listen.
    useLayoutEffect(() => {
        const answered = () => {
            clearTimeout(asked.current.timer);
            if (!asked.current.isStuck) held.end(project);
        };
        const listen = (event) => {
            if (event.source !== element.current?.contentWindow) return;
            const { ready, ran, problem, line } = event.data ?? {};
            if (ready) {
                clearTimeout(asked.current.timer);
                setIsReady(true);
            }
            if (ran) {
                answered();
                tell.current.onAnswer?.();
            }
            if (problem) tell.current.onProblem?.({ text: String(problem), line: Number(line) || 0 });
        };
        wait(ARRIVAL);
        window.addEventListener('message', listen);
        window.addEventListener('pagehide', answered);
        return () => {
            window.removeEventListener('message', listen);
            window.removeEventListener('pagehide', answered);
            answered();
        };
    }, [project]);

    useEffect(() => {
        if (!isReady) return undefined;
        const { page: before } = asked.current;
        const run = () => {
            tell.current.onProblem?.(null);
            const fresh = asked.current.turn !== turn;
            Object.assign(asked.current, { page, turn });
            wait(PATIENCE);
            held.start(project);
            // The frame's origin is opaque, so no name of it can be asked for; the panel's policy lets this address alone in.
            element.current.contentWindow.postMessage({ page, fresh }, '*');
        };
        const pause = setTimeout(run, before === undefined || before === page ? 0 : PAUSE);
        return () => clearTimeout(pause);
    }, [isReady, page, turn]);

    return <iframe ref={element} src={frame} title={title} sandbox="allow-scripts" referrerpolicy="no-referrer" {...rest} />;
}
