import { useState } from 'react';
import Tabs from './Tabs.jsx';
import { WrappedCode } from './turbo.jsx';
import { useI18n } from '../i18n/context.jsx';

// One large four-point star and two small ones, drawn for the page: the mark of a prompt to an agent.
function starPath(cx, cy, r) {
    const k = r * 0.22;
    return `M${cx} ${cy - r}C${cx + k} ${cy - k} ${cx + k} ${cy - k} ${cx + r} ${cy}`
        + `C${cx + k} ${cy + k} ${cx + k} ${cy + k} ${cx} ${cy + r}`
        + `C${cx - k} ${cy + k} ${cx - k} ${cy + k} ${cx - r} ${cy}`
        + `C${cx - k} ${cy - k} ${cx - k} ${cy - k} ${cx} ${cy - r}Z`;
}
const SPARKLE = [starPath(10, 13, 8.5), starPath(19.2, 5.2, 4.4), starPath(19.2, 19.2, 3.2)].join('');

function Sparkle() {
    return (
        <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" style={{ flex: 'none', marginInlineEnd: 10, opacity: 0.6 }}>
            <path d={SPARKLE} fill="currentColor" />
        </svg>
    );
}

// Every prompt's part sits in one grid cell, the others hidden, so the tallest sets the height and choosing another
// prompt never moves the page below.
function Stacked({ prompts, active, part }) {
    return (
        <div style={{ display: 'grid' }}>
            {prompts.map((prompt) => (
                <div
                    key={prompt.id}
                    aria-hidden={prompt.id !== active}
                    style={{
                        gridArea: '1 / 1', display: 'grid', minWidth: 0, visibility: prompt.id === active ? 'visible' : 'hidden',
                    }}
                >
                    {prompt[part]}
                </div>
            ))}
        </div>
    );
}

// The windows of the way by hand, side by side as `columns` gives them, one above the other on a narrow screen.
export function ManualColumns({ columns, children }) {
    return <div className="prompt-manual" style={{ '--columns': columns }}>{children}</div>;
}

// Windows one above the other in a column, the last taking the height left.
export function ManualStack({ children }) {
    return <div style={{ display: 'grid', gridTemplateRows: 'auto 1fr', gap: 16, minWidth: 0 }}>{children}</div>;
}

// A file of the way by hand, in the site's own code colours, as the guide's code blocks show one: a bar naming it over
// its text. The hero keeps Turbo's windows; the sections' many files stay quieter than the results they produce.
export function CodeFrame({ tokens, title, style, children }) {
    return (
        <section
            aria-label={title}
            style={{
                display: 'flex', flexDirection: 'column', minWidth: 0, border: `1px solid ${tokens.border}`, borderRadius: 10, overflow: 'hidden', background: `var(--code-bg, ${tokens.codeBg})`, ...style,
            }}
        >
            <div
                className="ltr"
                aria-hidden="true"
                style={{
                    flex: 'none', padding: '8px 14px', background: tokens.codeSurface, borderBottom: `1px solid ${tokens.border}`, fontFamily: tokens.mono, fontSize: 11.5, letterSpacing: 0.6, color: tokens.codeMuted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                }}
            >
                {title}
            </div>
            {children}
        </section>
    );
}

const codeText = (tokens) => ({
    padding: '14px 16px', fontFamily: tokens.mono, fontSize: 12.5, lineHeight: 1.65, color: tokens.codeText,
});

// What an app says, in the reader's language, as the code shown writes it: in a single-quoted string, or in a template
// literal with each {name} the variable it names.
export const quoted = (text) => text.replaceAll('\\', '\\\\').replaceAll("'", "\\'");
export const asTemplate = (sentence) => sentence.replace(/\{(\w+)\}/g, '${$1}');

export function CodeWindow({ tokens, title, code }) {
    return (
        <CodeFrame tokens={tokens} title={title}>
            <div style={{ ...codeText(tokens), flex: 1 }}>
                <WrappedCode code={code} syntax={tokens} />
            </div>
        </CodeFrame>
    );
}

// A code window as tall as the other windows in its row make it, its code scrolling inside; a fixed height where the
// windows stack (styles.css, .prompt-scroll).
export function ScrollingCodeWindow({ tokens, title, code }) {
    return (
        <div className="prompt-scroll">
            <CodeFrame tokens={tokens} title={title} style={{ position: 'absolute', inset: 0 }}>
                <div
                    tabIndex={0}
                    style={{
                        ...codeText(tokens), flex: 1, minHeight: 0, overflowY: 'auto', scrollbarColor: `${tokens.codeMuted} ${tokens.codeBg}`,
                    }}
                >
                    <WrappedCode code={code} syntax={tokens} />
                </div>
            </CodeFrame>
        </div>
    );
}

// A terminal's steps: what each is for, the commands typed and the files they wrote. A long line wraps, as WrappedCode's.
export function TerminalWindow({ tokens, steps }) {
    return (
        <CodeFrame tokens={tokens} title="Terminal">
            <div className="ltr" style={{ ...codeText(tokens), flex: 1, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                {steps.map(({ comment, commands, output = [] }, index) => (
                    <div key={commands[0]} style={{ marginTop: index ? 14 : 0 }}>
                        {comment && <div style={{ color: tokens.codeMuted }}>{`# ${comment}`}</div>}
                        {commands.map((command) => (
                            <div key={command}>
                                <span aria-hidden="true" style={{ color: tokens.codeMuted }}>$ </span>
                                {command}
                            </div>
                        ))}
                        {output.map((file) => <div key={file} style={{ color: tokens.codeStr }}>{file}</div>)}
                    </div>
                ))}
            </div>
        </CodeFrame>
    );
}

// A section of the home page that shows one job two ways: the prompt that asks an agent for it, whose result shows
// below it, or the files and commands that do it by hand. Each prompt is a tab: choosing one shows its result and its
// way by hand.
export default function PromptShowcase({ tokens, id, title, lede, prompts }) {
    const { t } = useI18n();
    const [active, setActive] = useState(prompts[0].id);
    const [isManualOpen, setIsManualOpen] = useState(false);
    const panelId = `${id}-prompt`;
    const manualId = `${id}-manual`;
    const tabs = prompts.map((prompt) => ({
        id: prompt.id,
        label: (
            <>
                <Sparkle />
                {t(prompt.prompt)}
            </>
        ),
    }));
    const unselected = tokens.isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.08)';

    return (
        <section id={id} style={{ padding: 'clamp(80px, 8.5vw, 120px) var(--content-x)' }}>
            <div style={{ marginBottom: 44, textAlign: 'center' }}>
                <h2 style={{ fontSize: 'clamp(36px, 9vw, 42px)', margin: '0 0 12px', fontWeight: 600, letterSpacing: -1, color: tokens.text }}>{t(title)}</h2>
                <p style={{ fontSize: 16, lineHeight: 1.6, color: tokens.textDim, margin: '0 auto', maxWidth: 640 }}>{t(lede)}</p>
            </div>

            <Tabs
                tokens={tokens}
                label={t('Prompts')}
                tabs={tabs}
                panelId={panelId}
                active={active}
                onSelect={setActive}
                style={{ flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginBottom: 0 }}
                tabStyle={(selected) => ({
                    display: 'inline-flex',
                    alignItems: 'center',
                    textAlign: 'start',
                    maxWidth: '100%',
                    padding: '12px 18px',
                    border: 'none',
                    borderRadius: '20px 20px 20px 6px',
                    background: selected ? tokens.text : unselected,
                    color: selected ? tokens.bg : tokens.textDim,
                    fontFamily: tokens.sans,
                    fontSize: 15.5,
                    lineHeight: 1.4,
                })}
            />

            <div role="tabpanel" id={panelId} aria-labelledby={`${panelId}-${active}`}>
                <div style={{ marginTop: 24 }}>
                    <Stacked prompts={prompts} active={active} part="result" />
                </div>
                {/* On a phone the way by hand starts closed, and its label opens it (styles.css). */}
                <div style={{ margin: '28px 0 18px', fontSize: 13, color: tokens.textMuted }}>
                    <span className="prompt-manual-label">{t('or by hand:')}</span>
                    <button
                        type="button"
                        className="prompt-manual-toggle"
                        aria-expanded={isManualOpen}
                        aria-controls={manualId}
                        onClick={() => setIsManualOpen((isOpen) => !isOpen)}
                        style={{
                            alignItems: 'center', gap: 8, minHeight: 36, padding: '0 14px', border: `1px solid ${tokens.border}`, borderRadius: 18, background: 'none', color: tokens.textDim, font: 'inherit', cursor: 'pointer',
                        }}
                    >
                        {t('or by hand:')}
                        <svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" style={{ transform: isManualOpen ? 'rotate(180deg)' : 'none' }}>
                            <path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                        </svg>
                    </button>
                </div>
                <div id={manualId} className={isManualOpen ? 'prompt-manual-body is-open' : 'prompt-manual-body'}>
                    <Stacked prompts={prompts} active={active} part="manual" />
                </div>
            </div>
        </section>
    );
}
