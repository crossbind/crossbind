import { useState } from 'react';
import { useI18n } from '../i18n/context.jsx';
import { untypeset } from '../i18n/index.js';
import CopyIcon from './CopyIcon.jsx';

// A command's address, a word with a slash, moves to the next line whole where a line holds it (styles.css). Where none
// does, it wraps after a slash of its path rather than mid-word: https://crossbind.dev/ setup.md.
const slashBreaks = (address) => address.split(/(\/+)/).flatMap((part, index) => (part === '/' ? [part, <wbr key={index} />] : [part]));
const withAddresses = (text) => text.split(/(\S+\/\S+)/).map((part, index) => (
    index % 2 ? <span key={index} className="command-chip-address">{slashBreaks(part)}</span> : part
));

// One command or line with a copy button: the install line on a library page, the create line on
// an example, the line an agent is given. Sized to sit in a row with links, not a full code block.
// The setup panel supplies its own frame, copy button and responsive spacing.
export default function CommandChip({ tokens, command, label, link, setup = false }) {
    const { lang, t } = useI18n();
    const [copied, setCopied] = useState(false);
    const [before, after] = link ? command.split(link.text) : [];

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(untypeset(command));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            // Clipboard is blocked outside a secure context; the text stays selectable.
        }
    };

    const copyLabel = label ?? t('Copy');
    // Upper case by the page's language, so a Turkish i becomes İ.
    const [idle, done] = setup ? [copyLabel, t('Copied')] : [copyLabel.toLocaleUpperCase(lang), t('Copied').toLocaleUpperCase(lang)];

    return (
        <div
            className="command-chip"
            style={setup ? undefined : {
                display: 'flex',
                alignItems: 'stretch',
                width: '100%',
                border: `1px solid ${tokens.borderStrong}`,
                borderRadius: 10,
                background: tokens.codeBg,
                overflow: 'hidden',
            }}
        >
            <code
                style={{
                    padding: setup ? undefined : '10px 14px',
                    fontFamily: tokens.mono,
                    fontSize: setup ? undefined : 13,
                    color: tokens.codeText,
                    overflowWrap: 'anywhere',
                    alignSelf: 'center',
                    flex: 1,
                }}
            >
                {link ? (
                    <>
                        {before}
                        <a
                            href={link.href}
                            dir="ltr"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ display: 'inline-block', maxWidth: '100%', color: tokens.accentText }}
                        >
                            {slashBreaks(link.text)}
                        </a>
                        {after}
                    </>
                ) : withAddresses(command)}
            </code>
            <button
                type="button"
                onClick={copy}
                className="tap-target"
                aria-label={t('Copy: {command}', { command })}
                style={setup ? undefined : {
                    border: 0,
                    borderInlineStart: `1px solid ${tokens.borderStrong}`,
                    cursor: 'pointer',
                    flexShrink: 0,
                    background: tokens.codeSurface,
                    color: tokens.textDim,
                    fontFamily: tokens.mono,
                    fontSize: 11,
                    letterSpacing: 0.8,
                    padding: '0 14px',
                }}
            >
                {setup && <CopyIcon isDone={copied} />}
                {/* Both labels share one cell, so the button keeps the wider one's width and the line beside it never re-wraps. */}
                <span aria-live="polite" style={{ display: 'grid' }}>
                    <span style={{ gridArea: '1 / 1', visibility: copied ? 'hidden' : 'visible' }}>{idle}</span>
                    <span style={{ gridArea: '1 / 1', visibility: copied ? 'visible' : 'hidden' }}>{done}</span>
                </span>
            </button>
        </div>
    );
}
