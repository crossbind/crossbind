import { useEffect, useState } from 'preact/hooks';
import Editor from '../../../../../learn/src/Editor.jsx';
import { names } from '../../../../../signing-kit/shared/app-source.js';
import Changes from '../../Changes.jsx';
import Phone from '../../Phone.jsx';
import { makerOf } from '../../people.js';
import { placeOf } from '../../problem.js';
import { CodeFrame, TOKENS } from '../../turbo.jsx';
import { words } from '../../words.js';

const { app: text, conflict } = words;
const PANEL = 'code';
const isApple = /Mac|iPhone|iPad/.test(navigator.platform);
const SAVE_KEYS = isApple ? '⌘S' : 'Ctrl+S';

function useSaveKey(save) {
    useEffect(() => {
        const press = (event) => {
            if (event.key.toLowerCase() !== 's' || event.altKey || event.shiftKey || !(isApple ? event.metaKey : event.ctrlKey)) return;
            event.preventDefault();
            save();
        };
        window.addEventListener('keydown', press);
        return () => window.removeEventListener('keydown', press);
    }, [save]);
}

// Another save came while this person was typing: nothing is written over until they choose.
function Conflict({ editor, last, isComparing, onCompare }) {
    return (
        <div className="conflict" role="alert">
            <p>{conflict.title(last.version, makerOf(last))}</p>
            <button type="button" onClick={onCompare}>{isComparing ? conflict.back : conflict.compare}</button>
            <button type="button" onClick={editor.useTheirs}>{conflict.theirs(last.version)}</button>
            <button type="button" className="primary" onClick={editor.keepMine}>{conflict.mine}</button>
        </div>
    );
}

function Problem({ problem, files }) {
    const place = placeOf(files, problem.line);
    return (
        <p className="problem" role="status">
            {place && <b>{`${place.file}:${place.line} `}</b>}
            {problem.text.replace(/^Uncaught /, '')}
        </p>
    );
}

export default function Code({ data, editor, part, saveHint }) {
    const { frame, files, project, versions, workspace } = data;
    const [open, setOpen] = useState(names[0]);
    const [problem, setProblem] = useState(null);
    const [wantsCompare, setWantsCompare] = useState(false);
    const isComparing = editor.isBehind && wantsCompare;
    useSaveKey(editor.save);

    const save = (
        <button type="button" className="turbo-action" aria-disabled={Boolean(saveHint) || editor.isSaving} title={saveHint} onClick={saveHint ? undefined : editor.save}>
            {editor.isSaving ? text.saving : text.save}
            <kbd>{SAVE_KEYS}</kbd>
        </button>
    );
    return (
        <div className="work" data-part={part}>
            <div className="work-code">
                {editor.isBehind && <Conflict editor={editor} last={versions[0]} isComparing={isComparing} onCompare={() => setWantsCompare(!isComparing)} />}
                <CodeFrame
                    title={open}
                    files={names}
                    active={open}
                    onSelect={setOpen}
                    label={text.files}
                    panelId={PANEL}
                    action={workspace.can.write && save}
                    message={problem && <Problem problem={problem} files={editor.shown} />}
                >
                    {isComparing
                        ? <Changes before={files[open]} after={editor.shown[open]} />
                        : <Editor key={open} tokens={TOKENS} label={open} value={editor.shown[open]} onChange={(value) => editor.edit(open, value)} readOnly={!workspace.can.write} fill />}
                </CodeFrame>
            </div>
            <Phone project={project.id} frame={frame} files={editor.shown} name={project.name} onProblem={setProblem} />
        </div>
    );
}
