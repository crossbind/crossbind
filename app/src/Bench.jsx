import { useState } from 'react';
import { configSource } from '../../tooling/playground/compiler/packages.js';
import Editor, { fitHeight } from '@crossbind/learn/src/Editor.jsx';
import { ConsoleLines } from '@crossbind/learn/src/output.jsx';
import { canRunPrebuilt } from '@crossbind/learn/src/prebuilt.js';
import { sameProject } from '@crossbind/learn/src/project.js';
import {
    CONFIG, MAIN, TOKENS, appPrebuilt, filesOf, shortName,
} from './parts.js';
import { leftWords } from './projects.js';

const LINE = '20px';
const LINE_PX = 20;
const textOf = (project, name) => (name === CONFIG ? configSource([...project.packages].sort(), Object.keys(project.files)) : project.files[name] ?? '');

// Where a project is read, run and answered: its files' tabs, the open file's editor, Run and Reset, why Run is off, and
// the output. A project runs while the sample's prebuilt module serves it, and one that needs a compile compiles with
// the account signed in: Run is off while it compiles, the output reads Compiling…, and what is left of the day's
// compiles stands under the tools from the first answer on. Signed out, Run is off and says why under it, with Sign in.
// A build that failed shows its log alone. Reset shows once a file is edited, and asks in its own row before it discards
// the edits; while a run or a compile goes, neither Reset, its question nor Packages is offered, and Stop stands in a
// run's Run. A device step's `question` takes the tools' row while it is up, with Don't Allow and Allow, which
// `onAnswer` hears. `grow` fills the bench's container, else the editor is as tall as the open file.
export default function Bench({
    sample, project, runner, offWords, grow = false, account, left, question = null, onAnswer, onSignIn, onPackages, onEdit, onReset,
}) {
    const files = filesOf(project);
    const [open, setOpen] = useState(MAIN);
    const [isAsking, setAsking] = useState(false);
    const isEdited = !sameProject(project, sample.project);
    const shown = files.includes(open) ? open : MAIN;
    const isServed = canRunPrebuilt(appPrebuilt(sample.id), project, sample.project);
    const canRun = isServed || Boolean(account);
    const isIdle = runner.phase === 'idle';
    const height = grow ? undefined : fitHeight(textOf(project, shown), LINE_PX);
    const lines = runner.lines.filter((line) => line.stream !== 'done');
    const run = () => {
        setAsking(false);
        runner.run({ sampleId: sample.id, project, original: sample.project });
    };
    const discard = () => {
        setAsking(false);
        onReset();
    };
    const onKeyDown = (event) => {
        if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
            event.preventDefault();
            run();
        }
    };
    let why = null;
    if (!canRun && account === null) why = <>{offWords}<button type="button" class="act" onClick={onSignIn}>Sign in</button></>;
    else if (!canRun) why = offWords;
    else if (!isServed && left !== null) why = leftWords(left);
    return (
        <div class={`bench${grow ? ' grow' : ''}`} onKeyDown={onKeyDown}>
            <div class="files" role="tablist" aria-label="Files">
                {files.map((name) => (
                    <button key={name} type="button" role="tab" aria-selected={name === shown} onClick={() => setOpen(name)}>{shortName(name)}</button>
                ))}
            </div>
            <div class="code" style={height ? { height } : undefined}>
                <Editor
                    key={`${sample.id}/${shown}`}
                    tokens={TOKENS}
                    label={shortName(shown)}
                    value={textOf(project, shown)}
                    onChange={(text) => onEdit(shown, text)}
                    readOnly={shown === CONFIG}
                    lineHeight={LINE}
                    fill
                />
            </div>
            <div class="tools">
                {question ? (
                    <>
                        <span class="ask">{question}</span>
                        <button type="button" class="quiet" onClick={() => onAnswer(false)}>Don’t Allow</button>
                        <button type="button" class="quiet allow" onClick={() => onAnswer(true)}>Allow</button>
                    </>
                ) : isAsking && isEdited && isIdle ? (
                    <>
                        <span class="ask">Discard your changes?</span>
                        <button type="button" class="quiet" onClick={() => setAsking(false)}>Keep</button>
                        <button type="button" class="quiet danger" onClick={discard}>Discard</button>
                    </>
                ) : (
                    <>
                        {runner.phase === 'running'
                            ? <button type="button" class="run" onClick={runner.stop}>Stop</button>
                            : <button type="button" class="run" disabled={!isIdle || !canRun} title={canRun ? undefined : offWords} onClick={run}>Run</button>}
                        {isEdited && isIdle && <button type="button" class="quiet" onClick={() => setAsking(true)}>Reset</button>}
                        {onPackages && isIdle && <button type="button" class="quiet end" onClick={onPackages}>Packages</button>}
                    </>
                )}
            </div>
            {why && <p class="why">{why}</p>}
            <div class="out" role="region" aria-label="Output">
                <div class="cap">Output</div>
                <div class="lines">
                    {runner.phase === 'compiling' && <div class="dimline">Compiling…</div>}
                    {runner.notice && !runner.buildLog && <div class="warn">{runner.notice.text}</div>}
                    {(lines.length > 0 || runner.buildLog) && <ConsoleLines tokens={TOKENS} lines={lines} buildLog={runner.buildLog} />}
                </div>
            </div>
        </div>
    );
}
