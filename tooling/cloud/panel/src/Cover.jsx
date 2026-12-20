import { useEffect, useRef, useState } from 'preact/hooks';
import { readLog } from './api.js';
import { createLine } from './line.js';
import { firstError } from './log.js';
import LiveView, { held } from './LiveView.jsx';
import { useIsClear } from './release.js';

const NEAR = '200px';
// The apps start one after another, so that one that does not answer is known from the others, whose process it holds.
const line = createLine();

// Read once the tile is near the screen: a workspace may hold a hundred projects.
function useNear(element) {
    const [isNear, setIsNear] = useState(false);
    useEffect(() => {
        const seen = new IntersectionObserver(([entry]) => entry.isIntersecting && setIsNear(true), { rootMargin: NEAR });
        seen.observe(element.current);
        return () => seen.disconnect();
    }, []);
    return isNear;
}

function useRead(isWanted, read, key) {
    const [value, setValue] = useState(null);
    useEffect(() => {
        if (!isWanted) return undefined;
        const reading = new AbortController();
        read(reading.signal).then(setValue, () => {
            // The letter stays where the app or the log does not come.
        });
        return () => reading.abort();
    }, [isWanted, key]);
    return value;
}

function useTurn(isWanted) {
    const [hasTurn, setHasTurn] = useState(false);
    const end = useRef(null);
    useEffect(() => {
        if (!isWanted) return undefined;
        end.current = line(() => setHasTurn(true));
        return () => {
            end.current();
            setHasTurn(false);
        };
    }, [isWanted]);
    return [hasTurn, () => end.current()];
}

// What a project looks like now: its app, running and out of reach of the keyboard and the pointer, the first error of its
// failed build, or its letter.
export default function Cover({ project, workspace, frame, readCover }) {
    const element = useRef(null);
    const isNear = useNear(element);
    const [isStuck, setIsStuck] = useState(() => held.has(project.id));
    const { id, name, version, build } = project;
    const app = useRead(isNear && !isStuck && Boolean(version && frame), (signal) => readCover(id, version, signal), version);
    const isWanted = useIsClear() && Boolean(app) && !isStuck;
    const [hasTurn, endTurn] = useTurn(isWanted);
    const isRunning = isWanted && hasTurn;
    const log = useRead(isNear && build?.state === 'failed', (signal) => readLog(workspace.id, id, build.id, signal).then((answer) => firstError(answer.log)), build?.id);
    return (
        <span ref={element} className="cover" aria-hidden="true">
            {isRunning && <span className="phone"><LiveView project={id} frame={frame} files={app.files} title={name} onAnswer={endTurn} onStuck={() => setIsStuck(true)} tabIndex={-1} inert /></span>}
            {log && <span className="cover-log">{log}</span>}
            {!isRunning && !log && <span className="letter">{[...name][0].toLocaleUpperCase('en')}</span>}
        </span>
    );
}
