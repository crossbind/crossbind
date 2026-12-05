import { useState } from 'react';
import { highlight } from '../../../tooling/learn/src/highlight.jsx';
import { useI18n } from '../i18n/context.jsx';
import { untypeset } from '../i18n/index.js';

// Docs code block. Forty framed windows down a reference page would be noise, so this is the slim bar
// gdal3.js uses on its doc pages: what file you are looking at, and a copy button.
export default function DocCode({ tokens, file, code, maxHeight }) {
    const { lang, t } = useI18n();
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(file === 'prompt' ? untypeset(code) : code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            // Clipboard is blocked outside a secure context; the text stays selectable.
        }
    };

    return (
        <div style={{
            margin: '18px 0 26px',
            border: `1px solid ${tokens.border}`,
            borderRadius: 10,
            overflow: 'hidden',
            background: tokens.codeBg,
        }}
        >
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                padding: '8px 14px',
                background: tokens.codeSurface,
                borderBottom: `1px solid ${tokens.border}`,
            }}
            >
                {/* A long file name shortens on a phone, so the copy button stays on screen. */}
                <span className="ltr" style={{
                    minWidth: 0,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    fontFamily: tokens.mono,
                    fontSize: 11.5,
                    letterSpacing: 0.6,
                    color: tokens.codeMuted,
                }}
                >
                    {file}
                </span>
                <button
                    type="button"
                    onClick={copy}
                    style={{
                        flexShrink: 0,
                        fontFamily: tokens.mono,
                        fontSize: 10.5,
                        letterSpacing: 0.8,
                        background: 'transparent',
                        color: tokens.codeMuted,
                        border: `1px solid ${tokens.border}`,
                        borderRadius: 5,
                        padding: '3px 9px',
                        cursor: 'pointer',
                    }}
                >
                    <span aria-live="polite">{(copied ? t('Copied') : t('Copy')).toLocaleUpperCase(lang)}</span>
                </button>
            </div>
            {/* The highlighter emits one div per line, so the indentation only survives with `pre`. */}
            <div className="ltr" style={{
                padding: '16px 18px',
                fontFamily: tokens.mono,
                fontSize: 12.5,
                lineHeight: 1.65,
                color: tokens.codeText,
                overflowX: 'auto',
                whiteSpace: 'pre',
                ...(maxHeight ? { maxHeight, overflowY: 'auto' } : {}),
            }}
            >
                {highlight(code, tokens)}
            </div>
        </div>
    );
}
