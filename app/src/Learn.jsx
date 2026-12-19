import { useEffect, useRef, useState } from 'react';
import { dialog, events } from '@crossbind/extension-app/page';
import { writeText } from '@crossbind/extension-clipboard/page';
import {
    editDraft, projectOf, readDrafts, updateDrafts, without,
} from '@crossbind/learn/src/drafts.js';
import { inline } from '@crossbind/learn/src/inline.jsx';
import { setFile } from '@crossbind/learn/src/project.js';
import { SAMPLES } from '@crossbind/learn/src/samples.js';
import { useRunner } from '@crossbind/learn/src/useRunner.js';
import Bench from './Bench.jsx';
import { takePicture } from './camera.js';
import { DEVICE_STEPS, isDeviceStep, namesOf } from './device.js';
import { useLayer } from './layers.js';
import {
    COMPILE_OFF, TOKENS, appPrebuilt, sectionsOf, stepsOf,
} from './parts.js';
import { compilingOf } from './projects.js';
import { askedWords, relayRun } from './relay.js';

// Learn: the tutorial's steps by part, then the app's own that use the device, and a step with its lesson, its files,
// Run and the output, which runs the step's prebuilt module, or compiles an edit of its C++ or Rust with the account
// signed in. Edits are kept per step on the device, as the site keeps them, until Reset. A device step's run relays
// what its code asks of the page, its user answering the step's question first; the run ends as the step is left,
// Learn hides or the app goes to the background, and its question with it.

const DRAFT_KEY = 'crossbind.app.learn';
// The device steps' files lie beside the tutorial's samples, outside the app's folder, whose own native code the app's
// build would take every main.js under it to import.
const DEVICE_FILES = import.meta.glob('../../tooling/learn/src/device/*/**/*', { query: '?raw', import: 'default', eager: true });
const deviceFilesOf = (sample) => Object.fromEntries(Object.entries(DEVICE_FILES)
    .filter(([file]) => file.startsWith(`../../tooling/learn/src/device/${sample}/`))
    .map(([file, text]) => [file.slice(`../../tooling/learn/src/device/${sample}/`.length), text]));
const LEARN_SAMPLES = [...SAMPLES, ...DEVICE_STEPS.map(({ sample, title }) => ({ id: sample, title, project: { files: deviceFilesOf(sample), packages: [] } }))];
const sampleOf = (id) => LEARN_SAMPLES.find((sample) => sample.id === id);
const STEPS = [...stepsOf(__CROSSBIND_VERSION__), ...DEVICE_STEPS.map((step) => ({ ...step, path: step.sample }))];

// What a device step's run gets of the page, in its own role: a dialog that its call answers once it closed, and the
// clipboard written, with nothing of what the system gave; and one picture of the camera (camera.js).
async function perform(name, made, ended) {
    if (name === 'camera') return takePicture({ mediaDevices: navigator.mediaDevices, make: (tag) => document.createElement(tag), ended });
    if (name === 'dialog.message') await dialog.message({ message: made.message });
    else if (name === 'clipboard.writeText') await writeText(made.text);
    else throw new Error(`This step does not call ${name}.`);
    return undefined;
}
const SECTIONS = sectionsOf(STEPS);
const NUMBERS = new Map(SECTIONS.flatMap((section) => section.pages.map((page) => [page.path, page.number])));
const CODE_STYLE = { fontSize: '0.88em', padding: '1px 4px' };
// A desktop's step has its lesson beside the bench, a phone's above it.
const WIDE = '(min-width: 900px)';

function useWide() {
    const [isWide, setWide] = useState(() => matchMedia(WIDE).matches);
    useEffect(() => {
        const media = matchMedia(WIDE);
        const change = () => setWide(media.matches);
        media.addEventListener('change', change);
        return () => media.removeEventListener('change', change);
    }, []);
    return isWide;
}

const text = (value) => inline(value, TOKENS, CODE_STYLE);

function Block({ block }) {
    if (block.type === 'callout') return <p class="try"><b>{`${block.title}.`}</b> {text(block.text)}</p>;
    if (block.type === 'h2') return <h2>{block.text}</h2>;
    if (block.type === 'ul') return <ul>{block.items.map((item) => <li key={item}>{text(item)}</li>)}</ul>;
    return <p>{text(block.text)}</p>;
}

function Lesson({ step }) {
    return (
        <div class="lesson">
            <h1>{step.title}</h1>
            <p class="lede">{text(step.lede)}</p>
            {step.blocks.map((block, index) => <Block key={index} block={block} />)}
        </div>
    );
}

// A device step's relay, made anew for each run, and its question: up with its words until a button answers it, or
// until the run ends, which answers it as Don't Allow and takes it down; `endsOnInactive()` is the latest run's.
function useRelay(id) {
    const [question, setQuestion] = useState(null);
    const asking = useRef(null);
    const latest = useRef(null);
    const answer = (isAllowed) => {
        const resolve = asking.current;
        asking.current = null;
        setQuestion(null);
        resolve?.(isAllowed);
    };
    const relay = () => {
        const run = relayRun({
            names: namesOf(id),
            ask: (name) => new Promise((resolve) => {
                asking.current = resolve;
                setQuestion(askedWords(name));
            }),
            perform,
        });
        latest.current = run;
        return {
            call: run.call,
            end() {
                run.end();
                answer(false);
            },
        };
    };
    const endsOnInactive = () => latest.current?.endsOnInactive() ?? true;
    return {
        question, answer, relay, endsOnInactive,
    };
}

function Step({
    id, isShown, drafts, isWide, account, compile, left, onSignIn, onEdit, onReset, onOpen, onBack,
}) {
    const sample = sampleOf(id);
    const index = STEPS.findIndex((step) => step.sample === id);
    const step = STEPS[index];
    const next = STEPS[index + 1];
    const isDevice = isDeviceStep(id);
    const {
        question, answer, relay, endsOnInactive,
    } = useRelay(id);
    const runner = useRunner({ ...compilingOf(account, compile), prebuilt: appPrebuilt, relay: isDevice ? relay : undefined });
    useEffect(() => () => runner.stop(), []);
    useEffect(() => {
        if (isDevice && !isShown) runner.stop();
    }, [isShown]);
    // A device step's run ends as the app goes to the background, which the host tells as `inactive` before a phone
    // holds the page, but while the system's own dialog or question of one of its calls is up (relay.js), and as the
    // page stops showing.
    useEffect(() => {
        if (!isDevice) return undefined;
        const hidden = () => {
            if (document.hidden) runner.stop();
        };
        document.addEventListener('visibilitychange', hidden);
        const stopHearing = events.on('inactive', () => {
            if (endsOnInactive()) runner.stop();
        });
        return () => {
            document.removeEventListener('visibilitychange', hidden);
            stopHearing();
        };
    }, []);
    const crumb = (
        <div class="crumb">
            <button type="button" onClick={onBack}>‹ Learn</button>
            <span class="at">{`${NUMBERS.get(id)} · ${step.part}`}</span>
        </div>
    );
    const bench = (
        <Bench
            sample={sample}
            project={projectOf(sample, drafts[id])}
            runner={runner}
            offWords={COMPILE_OFF.learn}
            grow={isWide}
            account={account}
            left={left}
            question={question}
            onAnswer={answer}
            onSignIn={onSignIn}
            onEdit={(file, value) => onEdit(sample, file, value)}
            onReset={() => onReset(sample)}
        />
    );
    const onward = next && (
        <button type="button" class="next" onClick={() => onOpen(next.sample)}>
            <span><span class="num">{NUMBERS.get(next.sample)}</span>{next.title}</span>
            <span class="go">›</span>
        </button>
    );
    if (isWide) return <div class="step"><div class="read">{crumb}<Lesson step={step} />{onward}</div>{bench}</div>;
    return <>{crumb}<Lesson step={step} />{bench}{onward}</>;
}

export default function Learn({
    isShown, account, compile, left, onSignIn,
}) {
    const [open, setOpen] = useState(null);
    useLayer(isShown && open !== null, () => setOpen(null));
    const [drafts, setDrafts] = useState(() => readDrafts(DRAFT_KEY, LEARN_SAMPLES).drafts);
    const isWide = useWide();
    const root = useRef(null);
    useEffect(() => {
        root.current?.closest('.view')?.scrollTo(0, 0);
    }, [open]);

    const edit = (sample, file, value) => {
        const change = (project) => setFile(project, file, value);
        setDrafts((current) => editDraft(current, sample, change));
        updateDrafts(DRAFT_KEY, LEARN_SAMPLES, (store) => ({ ...store, drafts: editDraft(store.drafts, sample, change) }));
    };
    const reset = (sample) => {
        setDrafts((current) => without(current, sample.id));
        updateDrafts(DRAFT_KEY, LEARN_SAMPLES, (store) => ({ ...store, drafts: without(store.drafts, sample.id) }));
    };

    if (open) {
        return (
            <div ref={root} class="learn">
                <Step
                    key={open}
                    id={open}
                    isShown={isShown}
                    drafts={drafts}
                    isWide={isWide}
                    account={account}
                    compile={compile}
                    left={left}
                    onSignIn={onSignIn}
                    onEdit={edit}
                    onReset={reset}
                    onOpen={setOpen}
                    onBack={() => setOpen(null)}
                />
            </div>
        );
    }
    return (
        <div ref={root} class="page">
            <div class="head"><h1>Learn</h1></div>
            {SECTIONS.map((section) => (
                <section key={section.label} aria-label={section.label}>
                    <div class="label">{section.label}</div>
                    <div class="rows">
                        {section.pages.map((page) => (
                            <button key={page.path} type="button" class="row" onClick={() => setOpen(page.path)}>
                                <span class="num">{page.number}</span>
                                <span class="main">{page.title}</span>
                            </button>
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
}
