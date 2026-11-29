import { useEffect, useRef, useState } from 'react';
import {
    editDraft, projectOf, readDrafts, updateDrafts, without,
} from '@crossbind/learn/src/drafts.js';
import { inline } from '@crossbind/learn/src/inline.jsx';
import { setFile } from '@crossbind/learn/src/project.js';
import { SAMPLES, findSample } from '@crossbind/learn/src/samples.js';
import { useRunner } from '@crossbind/learn/src/useRunner.js';
import Bench from './Bench.jsx';
import { useLayer } from './layers.js';
import {
    COMPILE_OFF, TOKENS, appPrebuilt, sectionsOf, stepsOf,
} from './parts.js';
import { compilingOf } from './projects.js';

// Learn: the tutorial's steps by part, and a step with its lesson, its files, Run and the output, which runs the step's
// prebuilt module, or compiles an edit of its C++ or Rust with the account signed in. Edits are kept per step on the
// device, as the site keeps them, until Reset.

const DRAFT_KEY = 'crossbind.app.learn';
const STEPS = stepsOf(__CROSSBIND_VERSION__);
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

function Step({
    id, drafts, isWide, account, compile, left, onSignIn, onEdit, onReset, onOpen, onBack,
}) {
    const sample = findSample(id);
    const index = STEPS.findIndex((step) => step.sample === id);
    const step = STEPS[index];
    const next = STEPS[index + 1];
    const runner = useRunner({ ...compilingOf(account, compile), prebuilt: appPrebuilt });
    useEffect(() => () => runner.stop(), []);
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
    const [drafts, setDrafts] = useState(() => readDrafts(DRAFT_KEY, SAMPLES).drafts);
    const isWide = useWide();
    const root = useRef(null);
    useEffect(() => {
        root.current?.closest('.view')?.scrollTo(0, 0);
    }, [open]);

    const edit = (sample, file, value) => {
        const change = (project) => setFile(project, file, value);
        setDrafts((current) => editDraft(current, sample, change));
        updateDrafts(DRAFT_KEY, SAMPLES, (store) => ({ ...store, drafts: editDraft(store.drafts, sample, change) }));
    };
    const reset = (sample) => {
        setDrafts((current) => without(current, sample.id));
        updateDrafts(DRAFT_KEY, SAMPLES, (store) => ({ ...store, drafts: without(store.drafts, sample.id) }));
    };

    if (open) {
        return (
            <div ref={root} class="learn">
                <Step
                    key={open}
                    id={open}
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
