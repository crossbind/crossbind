import { useState } from 'react';
import AgentLogos from '../components/AgentLogos.jsx';
import CommandChip from '../components/CommandChip.jsx';
import PlatformScene from '../components/PlatformScene.jsx';
import Tabs from '../components/Tabs.jsx';
import {
    TURBO, TURBO_SYNTAX, TitlePart, TurboMenu, TurboMenuLink, TurboWindow,
} from '../components/turbo.jsx';
import { primaryButtonStyle, secondaryButtonStyle } from '../components/ui.jsx';
import { highlight } from '../../../tooling/learn/src/highlight.jsx';
import {
    AGENT_PROMPT_PATH, CREATE_COMMANDS, EXTENSIONS_URL, HERO_CLAIMS, HERO_HEADLINE, HERO_LEDE, HERO_TERMINAL, PLAYGROUND_URL, RUNTIMES,
    SETUP_LINE_TEMPLATE, SETUP_LINE_VALUES,
} from '../data.js';
import heroMain from '../../../tooling/learn/src/samples/hero/main.js?raw';
import heroGreet from '../../../tooling/learn/src/samples/hero/native/greet.h?raw';
import heroMath from '../../../tooling/learn/src/samples/hero/native/math.rs?raw';
import { guideHref } from '../guide/nav.js';
import { useI18n } from '../i18n/context.jsx';
import { separatorsOf } from '../i18n/index.js';

// The band under the hero; the detail of each target is its tooltip.
function RunsOn({ tokens }) {
    const { t } = useI18n();

    return (
        <ul className="runs-on-list">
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

function ProjectSetup({ tokens }) {
    const { t } = useI18n();
    const [active, setActive] = useState('agent');
    const agent = active === 'agent';
    const tabs = [
        {
            id: 'agent',
            label: (
                <span className="hero-agent-label">
                    {t('AI agent')}
                    <AgentLogos />
                </span>
            ),
            command: t(SETUP_LINE_TEMPLATE, SETUP_LINE_VALUES),
        },
        ...CREATE_COMMANDS,
    ];

    return (
        <div className="hero-setup">
            <Tabs
                tokens={tokens}
                label={t('Project setup')}
                tabs={tabs}
                panelId="create-panel"
                active={active}
                onSelect={setActive}
                style={{ flexWrap: 'wrap', gap: 0, marginBottom: 0 }}
                tabStyle={(selected) => ({
                    background: 'transparent',
                    border: 0,
                    padding: '0 var(--setup-tab-padding)',
                    color: undefined,
                    fontFamily: tokens.sans,
                    fontWeight: selected ? 600 : 500,
                    fontSize: 13,
                })}
            />
            <div role="tabpanel" id="create-panel" className={agent ? 'hero-prompt' : undefined} aria-labelledby={`create-panel-${active}`}>
                <CommandChip
                    key={active}
                    tokens={tokens}
                    command={tabs.find((entry) => entry.id === active).command}
                    link={agent ? { text: SETUP_LINE_VALUES.url, href: AGENT_PROMPT_PATH } : undefined}
                    label={agent ? t('Copy prompt') : undefined}
                    setup
                />
            </div>
        </div>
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

// The headline breaks between its two parts first: each part stays whole while it fits and breaks inside itself only on
// a screen narrower than it.
const WHOLE = Object.freeze({ display: 'inline-block' });

// A browser breaks a line at a hyphen, so the headline keeps each hyphenated word (cross-platform) whole.
const keepHyphenated = (text) => text.split(/(\S+-\S+)/).map((part, index) => (
    index % 2 ? <span key={index} style={{ whiteSpace: 'nowrap' }}>{part}</span> : part
));

// The hero highlights C++ and Rust, so the proof sits right beside it: main.js imports both, shown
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

export default function Hero({ tokens }) {
    const { lang, t, href } = useI18n();
    // The translation chooses where the accent starts. Unspaced languages can wrap there without a visible space.
    const [headline, accent] = t(HERO_HEADLINE).split('\n');
    const isUnspaced = separatorsOf(lang).word === '';

    return (
        <section id="top" className="hero">
            <div className="hero-grid">
                <div
                    className="hero-copy"
                    style={{
                        '--hero-ink': tokens.text,
                        '--hero-soft': tokens.textDim,
                        '--hero-accent': tokens.accentText,
                        '--setup-line': tokens.isLight ? '#d8dde0' : '#49505e',
                        '--setup-fill': tokens.codeBg,
                        '--setup-button': tokens.isLight ? '#eef1f3' : '#373e4b',
                        '--setup-hover': tokens.isLight ? '#e4e9ed' : '#434b58',
                    }}
                >
                    <h1 style={{
                        fontFamily: tokens.sans,
                        fontSize: 'var(--hero-title)',
                        fontWeight: 600,
                        lineHeight: 1.08,
                        letterSpacing: '-0.04em',
                        margin: '0 0 20px',
                        textWrap: 'balance',
                        overflowWrap: 'anywhere',
                    }}
                    >
                        <span style={WHOLE}>{keepHyphenated(headline)}</span>
                        {isUnspaced ? <wbr /> : ' '}
                        <span style={{ ...WHOLE, color: tokens.accentDisplay }}>{keepHyphenated(accent)}</span>
                    </h1>

                    <p style={{ margin: '0 0 14px', fontSize: 18, lineHeight: 1.5, color: tokens.textDim, textWrap: 'pretty' }}>
                        {t(HERO_LEDE)}
                    </p>

                    <ul className="hero-claims">
                        {HERO_CLAIMS.map(({ label, path }) => (
                            <li key={label}>
                                <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d={path} />
                                </svg>
                                {t(label)}
                            </li>
                        ))}
                    </ul>

                    <ProjectSetup tokens={tokens} />

                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', margin: 'var(--hero-gap, 28px) 0 18px' }}>
                        <a className="tap-target" href={href(guideHref('quick-start'))} style={primaryButtonStyle(tokens)}>
                            {t('Get started')} <span aria-hidden="true" style={{ marginInlineStart: 5 }}>{lang === 'ar' ? '←' : '→'}</span>
                        </a>
                        <a className="tap-target" href={href(EXTENSIONS_URL)} style={secondaryButtonStyle(tokens)}>
                            {t('Explore extensions')}
                        </a>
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
        </section>
    );
}
