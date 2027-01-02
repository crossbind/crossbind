import { useEffect, useRef, useState } from 'react';
import { configSource } from '../../tooling/playground/compiler/packages.js';
import Editor, { fitHeight } from '@crossbind/learn/src/Editor.jsx';
import { ConsoleLines } from '@crossbind/learn/src/output.jsx';
import { canRunPrebuilt } from '@crossbind/learn/src/prebuilt.js';
import { sameProject } from '@crossbind/learn/src/project.js';
import { i18n, t } from './i18n/index.js';
import {
    CONFIG, MAIN, SITE_DEMO, TOKENS, appPrebuilt, filesOf, shortName,
} from './parts.js';
import { IN_APP, IS_TV, feelEnd } from './phone.js';
import { leftWords } from './projects.js';

const LINE = '20px';
const LINE_PX = 20;
const textOf = (project, name) => (name === CONFIG ? configSource([...project.packages].sort(), Object.keys(project.files)) : project.files[name] ?? '');

function showTyped(field, output) {
    const line = field.value.slice(0, field.selectionStart).split('\n').length * LINE_PX;
    // Its own scroller first, which the Playground's is, then the page's.
    if (line + LINE_PX > field.scrollTop + field.clientHeight) field.scrollTop = line + LINE_PX - field.clientHeight;
    const view = field.closest('.view');
    const { top, bottom } = view.getBoundingClientRect();
    const past = output.getBoundingClientRect().bottom - bottom;
    const room = field.getBoundingClientRect().top + line - field.scrollTop - LINE_PX - top;
    if (past > 0) view.scrollBy(0, Math.min(past, room));
}

// Where a project is read, run and answered: its files' tabs, the open file's editor, Run and Reset, why Run is off, and
// the output. A project runs while the sample's prebuilt module serves it, and one that needs a compile compiles with
// the account signed in: Run is off while it compiles, but not disabled, which would take the focus from it; the output
// reads Compiling…, and what is left of the day's compiles stands under the tools from the first answer on. Signed out,
// Run is off and says why under it, with Sign in.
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
    const output = useRef(null);
    // Under Run, which can stand at a phone's foot: into view as a run begins, and whole once it has ended.
    const showOutput = () => output.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    // The keyboard takes the page's foot: what is typed stays in view, and under it as much of Run and the output as fits.
    const bench = useRef(null);
    useEffect(() => {
        const view = bench.current.closest('.view');
        let before = view.clientHeight;
        // The page's layout follows its window's resize a frame later.
        const watch = new ResizeObserver(() => {
            const isShorter = view.clientHeight < before;
            before = view.clientHeight;
            const field = document.activeElement;
            if (isShorter && field?.matches('textarea') && bench.current.contains(field)) showTyped(field, output.current);
        });
        watch.observe(view);
        return () => watch.disconnect();
    }, []);
    const run = () => {
        if (!canRun || !isIdle) return;
        setAsking(false);
        runner.run({ sampleId: sample.id, project, original: sample.project }).then((ended) => {
            feelEnd(ended);
            showOutput();
        });
        showOutput();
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
    if (!canRun && SITE_DEMO) why = <a href="/playground/" target="_blank" rel="noopener noreferrer">{t('Playground')} ↗</a>;
    else if (!canRun && account === null) why = <>{t(offWords)}<button type="button" class="act" onClick={onSignIn}>{t('Sign in')}</button></>;
    else if (!canRun && IN_APP) why = t(offWords);
    else if (!isServed && left !== null) why = leftWords(left);
    return (
        <div ref={bench} class={`bench${grow ? ' grow' : ''}`} onKeyDown={onKeyDown}>
            <div class="files" role="tablist" aria-label={t('Files')}>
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
                    wraps={IS_TV}
                    fill
                />
            </div>
            <div class="tools">
                {question ? (
                    <>
                        <span class="ask">{question}</span>
                        <button type="button" class="quiet" onClick={() => onAnswer(false)}>{t('Don’t Allow')}</button>
                        <button type="button" class="quiet allow" onClick={() => onAnswer(true)}>{t('Allow')}</button>
                    </>
                ) : isAsking && isEdited && isIdle ? (
                    <>
                        <span class="ask">{t('Discard your changes?')}</span>
                        <button type="button" class="quiet" onClick={() => setAsking(false)}>{t('Keep')}</button>
                        <button type="button" class="quiet danger" onClick={discard}>{t('Discard')}</button>
                    </>
                ) : (
                    <>
                        {runner.phase === 'running'
                            ? <button type="button" class="run" onClick={runner.stop}>{t('Stop')}</button>
                            : <button type="button" class="run" disabled={!canRun} aria-disabled={canRun && !isIdle ? 'true' : undefined} title={canRun || !IN_APP || SITE_DEMO ? undefined : t(offWords)} onClick={run}>{t('Run')}</button>}
                        {isEdited && isIdle && <button type="button" class="quiet" onClick={() => setAsking(true)}>{t('Reset')}</button>}
                        {onPackages && isIdle && <button type="button" class="quiet end" onClick={onPackages}>{t('Packages')}</button>}
                    </>
                )}
            </div>
            {why && <p class="why">{why}</p>}
            <div ref={output} class="out" tabIndex={-1} role="region" aria-label={t('Output')}>
                <div class="cap">{t('Output')}</div>
                <div class="lines">
                    {runner.phase === 'compiling' && <div class="dimline" dir="auto">{t('Compiling…')}</div>}
                    {runner.notice && !runner.buildLog && <div class="warn" dir="auto">{t(runner.notice.text)}</div>}
                    {(lines.length > 0 || runner.buildLog) && <ConsoleLines tokens={TOKENS} lines={lines} buildLog={runner.buildLog} i18n={i18n} />}
                </div>
            </div>
        </div>
    );
}
