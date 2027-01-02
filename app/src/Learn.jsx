import { useEffect, useRef, useState } from 'react';
import { app, dialog, events } from '@crossbind/extension-app/page';
import { writeText } from '@crossbind/extension-clipboard/page';
import { actions, sheet } from '@crossbind/extension-native-ui/page';
import {
    editDraft, projectOf, readDrafts, updateDrafts, without,
} from '@crossbind/learn/src/drafts.js';
import { inline } from '@crossbind/learn/src/inline.jsx';
import { setFile } from '@crossbind/learn/src/project.js';
import { SAMPLES } from '@crossbind/learn/src/samples.js';
import { useRunner } from '@crossbind/learn/src/useRunner.js';
import Bench from './Bench.jsx';
import { isHeadset, isSnap, takePicture } from './camera.js';
import { DEVICE_STEPS, isDeviceStep, namesOf } from './device.js';
import { i18n, t } from './i18n/index.js';
import { usePages } from './pages.js';
import { IN_APP, IS_TV, impact } from './phone.js';
import {
    COMPILE_OFF, SITE_DEMO, TOKENS, appPrebuilt, sectionsOf, stepsOf,
} from './parts.js';
import { compilingOf } from './projects.js';
import { askedWords, relayRun } from './relay.js';
import { playRhythm } from './rhythm.js';
import { useWide } from './wide.js';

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

// What a device step's run gets of the page, in its own role: a dialog that its call answers once it closed, and the
// clipboard written, with nothing of what the system gave; one picture of the camera (camera.js); what its user typed
// into a form of one field, or picked of a menu, null where they cancelled; and a rhythm played (rhythm.js). The run's
// end closes a form or a menu that is up.
const PERFORMED = Object.freeze({
    camera: (made, ended) => takePicture({
        mediaDevices: navigator.mediaDevices, make: (tag) => document.createElement(tag), ended, isInSnap: async () => isSnap(await app.paths()),
        isOnHeadset: isHeadset(navigator.userAgent),
    }),
    'dialog.message': async ({ message }) => { await dialog.message({ message }); },
    'clipboard.writeText': async ({ text }) => { await writeText(text); },
    'sheet.present': async ({ title, input }, signal) => {
        const content = [{ type: 'input', id: 'answer', label: input, required: true }, { type: 'button', id: 'done', label: t('Done') }];
        return (await sheet.present({ title, content, signal }))?.values.answer ?? null;
    },
    'actions.show': ({ title, items }, signal) => actions.show({ title, items: items.map((item) => ({ id: item, title: item })), signal }),
    'haptics.impact': async ({ pattern }, ended) => { await playRhythm({ pattern, impact, ended }); },
});
const perform = async (name, made, ended) => PERFORMED[name](made, ended);

// The steps in the page's language, made once a language: { steps, sections, numbers }.
const made = new Map();
function lessons() {
    if (!made.has(i18n.lang)) {
        const steps = stepsOf(__CROSSBIND_VERSION__, IN_APP && !SITE_DEMO);
        const sections = sectionsOf(steps);
        made.set(i18n.lang, { steps, sections, numbers: new Map(sections.flatMap((section) => section.pages.map((page) => [page.path, page.number]))) });
    }
    return made.get(i18n.lang);
}
const CODE_STYLE = { fontSize: '0.88em', padding: '1px 4px' };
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
                setQuestion(name);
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
        question: question && askedWords(question), answer, relay, endsOnInactive,
    };
}

function Step({
    id, isShown, drafts, isWide, account, compile, left, onSignIn, onEdit, onReset, onOpen, onBack,
}) {
    const sample = sampleOf(id);
    const { steps, numbers } = lessons();
    const index = steps.findIndex((step) => step.sample === id);
    const step = steps[index];
    const next = steps[index + 1];
    const isDevice = isDeviceStep(id);
    const {
        question, answer, relay, endsOnInactive,
    } = useRelay(id);
    const runner = useRunner({ ...compilingOf(account, compile), prebuilt: appPrebuilt, relay: isDevice ? relay : undefined, i18n });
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
            <button type="button" onClick={onBack}>{`‹ ${t('Learn')}`}</button>
            <span class="at">{`${numbers.get(id)} · ${step.part}`}</span>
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
            <span><span class="num">{numbers.get(next.sample)}</span>{next.title}</span>
            <span class="go">›</span>
        </button>
    );
    if (isWide) return <div class={IS_TV ? 'step tv' : 'step'}><div class="read" tabIndex={-1}>{crumb}<Lesson step={step} />{onward}</div>{bench}</div>;
    return <>{crumb}<Lesson step={step} />{bench}{onward}</>;
}

export default function Learn({
    isShown, again, account, compile, left, onSignIn,
}) {
    const [open, setOpen] = useState(null);
    const pages = usePages({ isShown, again });
    const [drafts, setDrafts] = useState(() => readDrafts(DRAFT_KEY, LEARN_SAMPLES).drafts);
    const isWide = useWide();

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
            <div ref={pages.root} class="learn">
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
                    onOpen={(id) => pages.replace(() => setOpen(id))}
                    onBack={pages.back}
                />
            </div>
        );
    }
    return (
        <div ref={pages.root} class="page">
            <div class="head"><h1>{t('Learn')}</h1></div>
            {lessons().sections.map((section) => (
                <section key={section.label} aria-label={section.label}>
                    <div class="label">{section.label}</div>
                    <div class="rows">
                        {section.pages.map((page) => (
                            <button key={page.path} type="button" class="row" onClick={() => pages.open(() => setOpen(page.path), () => setOpen(null))}>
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
