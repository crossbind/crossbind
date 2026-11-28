import { useState } from 'react';
import { configSource } from '../../tooling/cloud/compiler/packages.js';
import Editor, { fitHeight } from '@crossbind/learn/src/Editor.jsx';
import { ConsoleLines } from '@crossbind/learn/src/output.jsx';
import { canRunPrebuilt } from '@crossbind/learn/src/prebuilt.js';
import {
    CONFIG, MAIN, TOKENS, appPrebuilt, filesOf, shortName,
} from './parts.js';

const LINE = '20px';
const LINE_PX = 20;
const textOf = (project, name) => (name === CONFIG ? configSource([...project.packages].sort()) : project.files[name] ?? '');

// Where a project is read, run and answered: its files' tabs, the open file's editor, Run and Reset, why Run is off, and
// the output. A project runs while the sample's prebuilt module serves it; one that needs a compile has Run off and
// says why under it. `grow` fills the bench's container, else the editor is as tall as the open file.
export default function Bench({
    sample, project, runner, offWords, grow = false, onEdit, onReset,
}) {
    const files = filesOf(project);
    const [open, setOpen] = useState(MAIN);
    const shown = files.includes(open) ? open : MAIN;
    const isServed = canRunPrebuilt(appPrebuilt(sample.id), project, sample.project);
    const isIdle = runner.phase === 'idle';
    const height = grow ? undefined : fitHeight(textOf(project, shown), LINE_PX);
    const lines = runner.lines.filter((line) => line.stream !== 'done');
    const run = () => runner.run({ sampleId: sample.id, project, original: sample.project });
    const onKeyDown = (event) => {
        if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
            event.preventDefault();
            run();
        }
    };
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
                {runner.phase === 'running'
                    ? <button type="button" class="run" onClick={runner.stop}>Stop</button>
                    : <button type="button" class="run" disabled={!isIdle || !isServed} title={isServed ? undefined : offWords} onClick={run}>Run</button>}
                <button type="button" class="quiet" disabled={!isIdle} onClick={onReset}>Reset</button>
            </div>
            {!isServed && <p class="why">{offWords}</p>}
            <div class="out" role="region" aria-label="Output">
                <div class="cap">Output</div>
                <div class="lines">
                    {runner.notice && <div class="warn">{runner.notice.text}</div>}
                    {lines.length > 0 && <ConsoleLines tokens={TOKENS} lines={lines} buildLog="" />}
                </div>
            </div>
        </div>
    );
}
