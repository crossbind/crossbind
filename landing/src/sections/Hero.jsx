import { Fragment, useState } from 'react';
import CommandChip from '../components/CommandChip.jsx';
import PlatformScene from '../components/PlatformScene.jsx';
import PromptModal from '../components/PromptModal.jsx';
import Tabs from '../components/Tabs.jsx';
import {
    TURBO, TURBO_SYNTAX, TitlePart, TurboMenu, TurboMenuLink, TurboWindow,
} from '../components/turbo.jsx';
import { primaryButtonStyle, secondaryButtonStyle } from '../components/ui.jsx';
import { highlight } from '../../../tooling/learn/src/highlight.jsx';
import {
    CREATE_COMMANDS, HERO_HEADLINE, HERO_LEDE, HERO_TERMINAL, PLAYGROUND_URL, RUNTIMES,
} from '../data.js';
import heroMain from '../../../tooling/learn/src/samples/hero/main.js?raw';
import heroGreet from '../../../tooling/learn/src/samples/hero/native/greet.h?raw';
import heroMath from '../../../tooling/learn/src/samples/hero/native/math.rs?raw';
import { guideHref } from '../guide/nav.js';
import { useI18n } from '../i18n/context.jsx';
import { catalogOf, localeOf, separatorsOf } from '../i18n/index.js';

// A headline part breaks only at a space in a language without spaces between words, and the Japanese accent,
// あらゆる環境へ。, has none: eight full-width characters, near a 320px phone's line at the hero's 36px. Below 347px its
// type shrinks to fit.
const HEADLINE_SIZE = Object.freeze({ ja: 'min(var(--hero-title), 10.4vw)' });

// The band under the hero; the detail of each target is its tooltip.
function RunsOn({ tokens }) {
    const { t } = useI18n();

    return (
        <ul className="runs-on-list" style={{ marginTop: 40 }}>
            {RUNTIMES.map((runtime) => (
                <li key={runtime.id} className="runs-on-item" title={t(runtime.detail)}>
                    <span style={{ display: 'flex', color: tokens.textMuted, marginBottom: 8 }}>
                        <PlatformScene id={runtime.scene} />
                    </span>
                    <span style={{ fontSize: 15, fontWeight: 600, color: tokens.text }}>{t(runtime.title)}</span>
                    <span style={{ maxWidth: 190, fontSize: 13, color: tokens.textMuted, textAlign: 'center', textWrap: 'balance' }}>
                        <span className="ltr">{runtime.names}</span>
                        {runtime.via && (
                            <>
                                <br />
                                {t(runtime.via)}
                            </>
                        )}
                    </span>
                </li>
            ))}
        </ul>
    );
}

function CreateCommand({ tokens }) {
    const { t } = useI18n();
    const [active, setActive] = useState(CREATE_COMMANDS[0].id);
    const { command } = CREATE_COMMANDS.find((entry) => entry.id === active);

    return (
        <>
            <Tabs tokens={tokens} label={t('Package manager')} tabs={CREATE_COMMANDS} panelId="create-panel" active={active} onSelect={setActive} />
            <div role="tabpanel" id="create-panel" aria-labelledby={`create-panel-${active}`} style={{ maxWidth: 560 }}>
                <CommandChip tokens={tokens} command={command} />
            </div>
        </>
    );
}

// The playground's hero sample, which Run opens in the playground's Turbo look: main.js imports the
// sample's own C++ and Rust, and each call is awaited because browsers run the module in a worker by
// default.
const HERO_FILES = Object.freeze([
    { id: 'main.js', label: 'main.js', code: heroMain.trimEnd() },
    { id: 'greet.h', label: 'greet.h', code: heroGreet.trimEnd() },
    { id: 'math.rs', label: 'math.rs', code: heroMath.trimEnd() },
]);
const HERO_RUN = `${PLAYGROUND_URL}?sample=hero`;

// A line of the headline or the lede breaks between sentences first: each sentence stays whole while it fits and
// breaks inside itself only on a screen narrower than it, so no line breaks one in two ("Publish to the / app stores").
const WHOLE = Object.freeze({ display: 'inline-block' });

const sentencesOf = (text, locale) => [...new Intl.Segmenter(locale, { granularity: 'sentence' }).segment(text)]
    .map(({ segment }) => segment.trim());

// The Japanese lede's phrases, grouped by sentence: a sentence ends with its 。.
const phrasesBySentence = (phrases) => phrases.reduce((sentences, phrase) => {
    const last = sentences.at(-1);
    const isOpen = last && !last.at(-1).endsWith('。');
    return isOpen ? [...sentences.slice(0, -1), [...last, phrase]] : [...sentences, [phrase]];
}, []);

// A browser breaks a line at a hyphen, so the lede keeps each hyphenated word (third-party) whole.
const keepHyphenated = (text) => text.split(/(\S+-\S+)/).map((part, index) => (
    index % 2 ? <span key={index} style={{ whiteSpace: 'nowrap' }}>{part}</span> : part
));

// The lede claims C++ and Rust, so the proof sits right beside it: main.js imports both, shown
// in Turbo C++, the IDE a generation first wrote C++ in: the files are its menu, the code is in its
// editor window. Every file stays in one grid cell, so switching keeps the window's height.
function UniversalCode({ tokens }) {
    const { t, href } = useI18n();
    const [active, setActive] = useState(HERO_FILES[0].id);
    const syntax = { ...tokens, ...TURBO_SYNTAX };

    return (
        <div style={{
            borderRadius: 4,
            overflow: 'hidden',
            background: TURBO.blue,
            color: TURBO.yellow,
            fontFamily: tokens.mono,
            fontSize: 13,
            lineHeight: '20px',
        }}
        >
            <TurboMenu tokens={tokens} label={t('Files')} tabs={HERO_FILES} panelId="hero-file" active={active} onSelect={setActive}>
                <TurboMenuLink href={href(HERO_RUN)} label={t('Try in Playground')} short={t('Try')} />
            </TurboMenu>
            <div style={{ padding: '14px 6px 6px' }}>
                <div style={{ position: 'relative', border: `3px double ${TURBO.white}` }}>
                    <TitlePart style={{ insetInlineStart: 8 }}>[<span style={{ color: TURBO.lime }}>■</span>]</TitlePart>
                    <TitlePart style={{ left: '50%', transform: 'translateX(-50%)' }}>{active}</TitlePart>
                    <TitlePart style={{ insetInlineEnd: 8 }}>1</TitlePart>
                    <div
                        role="tabpanel"
                        id="hero-file"
                        className="ltr"
                        aria-labelledby={`hero-file-${active}`}
                        style={{ display: 'grid', overflowX: 'auto', padding: '10px 14px', whiteSpace: 'pre' }}
                    >
                        {HERO_FILES.map((file) => (
                            <div key={file.id} style={{ gridArea: '1 / 1', visibility: file.id === active ? 'visible' : 'hidden' }}>
                                {highlight(file.code, syntax)}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

// The app commands, in a window of their own: the code window's Run runs main.js in the playground, and these are typed
// in a terminal, so the two stay apart.
function AppTerminal({ tokens }) {
    return (
        <div style={{
            marginTop: 16, padding: '14px 6px 6px', borderRadius: 4, background: TURBO.black, fontFamily: tokens.mono, fontSize: 13, lineHeight: '20px',
        }}
        >
            <TurboWindow title="Terminal" background={TURBO.black}>
                {/* A long command scrolls inside the frame, as the code window's do, so a phone never scrolls the page sideways. */}
                <div className="ltr" style={{ overflowX: 'auto', padding: '10px 14px', color: TURBO.white, whiteSpace: 'pre' }}>
                    {HERO_TERMINAL.map(({ comment, command }, index) => (
                        <div key={command} style={{ marginTop: index ? 20 : 0 }}>
                            <div style={{ color: TURBO.gray }}>{`# ${comment}`}</div>
                            <div>
                                <span aria-hidden="true" style={{ color: TURBO.gray }}>$ </span>
                                {command}
                            </div>
                        </div>
                    ))}
                </div>
            </TurboWindow>
        </div>
    );
}

// The docs path is the primary call; the agent prompt stays one click away as the secondary.
function AgentSetup({ tokens, onOpen }) {
    const { t } = useI18n();

    return (
        <button
            type="button"
            className="tap-target"
            onClick={onOpen}
            aria-haspopup="dialog"
            style={{ ...secondaryButtonStyle(tokens), cursor: 'pointer' }}
        >
            {t('Agent setup')}
        </button>
    );
}

export default function Hero({ tokens }) {
    const { lang, t, href } = useI18n();
    const [promptOpen, setPromptOpen] = useState(false);
    // The headline's two sentences sit on one line where they fit and one above the other where they do not. The
    // translation's line break marks where the accent starts, so each language keeps its own word order. A language
    // that puts no space between its words (Chinese) would break a line between any two of its characters: its
    // headline breaks there and at its spaces alone.
    const [headline, accent] = t(HERO_HEADLINE).split('\n');
    const isUnspaced = separatorsOf(lang).word === '';
    const ledePhrases = lang === 'ja' ? catalogOf(lang).heroLedePhrases : undefined;
    const ledeSentences = HERO_LEDE.map((line, index) => (
        ledePhrases ? phrasesBySentence(ledePhrases[index]) : sentencesOf(t(line), localeOf(lang))
    ));

    return (
        <section className="hero" style={{ padding: '40px var(--content-x) 48px' }}>
            <div className="hero-grid">
                <div>
                    <h1 style={{
                        fontFamily: tokens.sans,
                        fontSize: HEADLINE_SIZE[lang] ?? 'var(--hero-title)',
                        fontWeight: 600,
                        lineHeight: 1.04,
                        letterSpacing: '-0.04em',
                        margin: '0 0 20px',
                        textWrap: 'balance',
                        wordBreak: isUnspaced ? 'keep-all' : undefined,
                    }}
                    >
                        <span style={WHOLE}>{headline}</span>
                        {isUnspaced ? <wbr /> : ' '}
                        <span style={{ ...WHOLE, color: tokens.accentDisplay }}>{accent}</span>
                    </h1>

                    {/* Each line is a paragraph of its own, set apart so the two read as two thoughts. */}
                    <div style={{
                        maxWidth: 640, margin: '0 0 36px', fontSize: 17, lineHeight: 1.55, color: tokens.textDim, textWrap: 'pretty',
                        ...(ledePhrases && { wordBreak: 'keep-all', overflowWrap: 'anywhere' }),
                    }}
                    >
                        {HERO_LEDE.map((line, index) => (
                            <p key={line} style={{ margin: index === 0 ? '0 0 10px' : 0 }}>
                                {ledeSentences[index].map((sentence, i) => (
                                    <Fragment key={i}>
                                        {i > 0 && (isUnspaced ? <wbr /> : ' ')}
                                        <span style={WHOLE}>
                                            {ledePhrases
                                                ? sentence.flatMap((phrase, j) => (j ? [<wbr key={j} />, phrase] : [phrase]))
                                                : keepHyphenated(sentence)}
                                        </span>
                                    </Fragment>
                                ))}
                            </p>
                        ))}
                    </div>

                    <CreateCommand tokens={tokens} />

                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', margin: '36px 0 18px' }}>
                        <a className="tap-target" href={href(guideHref('quick-start'))} style={primaryButtonStyle(tokens)}>
                            {t('Get started')}
                        </a>
                        <AgentSetup tokens={tokens} onOpen={() => setPromptOpen(true)} />
                    </div>

                    <p style={{ margin: 0, fontSize: 13.5, color: tokens.textMuted }}>
                        {t('Free and open source under the MIT license.')}
                    </p>
                </div>

                <div style={{ minWidth: 0 }}>
                    <UniversalCode tokens={tokens} />
                    <AppTerminal tokens={tokens} />
                </div>
            </div>

            <RunsOn tokens={tokens} />

            <PromptModal tokens={tokens} open={promptOpen} onClose={() => setPromptOpen(false)} />
        </section>
    );
}
