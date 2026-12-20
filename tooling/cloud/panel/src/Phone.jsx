import { useState } from 'preact/hooks';
import Icon from './Icon.jsx';
import LiveView, { held } from './LiveView.jsx';
import { useIsClear } from './release.js';
import { words } from './words.js';

const { app: text } = words;

// The app running in a phone. One that stopped answering is taken away until the person asks for it again.
export default function Phone({ project, frame, files, name, onProblem }) {
    const [turn, setTurn] = useState(0);
    const [isStuck, setIsStuck] = useState(() => held.has(project));
    const isClear = useIsClear();
    if (!frame) return <p className="no-view">{text.noView}</p>;

    const restart = () => {
        setIsStuck(false);
        setTurn(turn + 1);
    };
    const isRunning = !isStuck && isClear;
    return (
        <div className="phone-view">
            <div className="phone">
                {isRunning && <LiveView project={project} frame={frame} files={files} title={`${text.view}: ${name}`} turn={turn} onProblem={onProblem} onStuck={() => setIsStuck(true)} />}
                {isStuck && (
                    <div className="stuck" role="alert">
                        <p>{text.stuck}</p>
                        <button type="button" onClick={restart}>{text.run}</button>
                    </div>
                )}
                {!isStuck && !isClear && <div className="stuck" role="status"><p>{text.leaving}</p></div>}
            </div>
            {isRunning && <button type="button" className="square restart" aria-label={text.restart} title={text.restart} onClick={restart}><Icon name="again" size={15} /></button>}
        </div>
    );
}
