import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n/context.jsx';
import { searchGuide } from './search.js';

// Native <dialog> handles focus and Escape. The results list handles arrow keys and Enter.
export default function Search({
    tokens, open, onOpen, onClose,
}) {
    const { lang, t } = useI18n();
    const ref = useRef(null);
    const list = useRef(null);
    const [query, setQuery] = useState('');
    const [cursor, setCursor] = useState(0);
    const results = searchGuide(query, lang);

    useEffect(() => {
        const onShortcut = (event) => {
            if ((event.metaKey || event.ctrlKey) && event.key?.toLowerCase() === 'k') {
                event.preventDefault();
                if (open) onClose();
                else onOpen();
            }
        };
        window.addEventListener('keydown', onShortcut);
        return () => window.removeEventListener('keydown', onShortcut);
    }, [open, onOpen, onClose]);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (open && !el.open) el.showModal();
        if (!open && el.open) el.close();
        // A fresh query every time it opens; a stale one hides the "type to search" affordance.
        if (!open) {
            setQuery('');
            setCursor(0);
        }
    }, [open]);

    const move = (step) => {
        if (results.length === 0) return;
        const next = (cursor + step + results.length) % results.length;
        setCursor(next);
        list.current.children[next]?.scrollIntoView({ block: 'nearest' });
    };

    const onKeyDown = (event) => {
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            move(1);
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            move(-1);
        } else if (event.key === 'Enter' && results[cursor]) {
            event.preventDefault();
            window.location.href = results[cursor].href;
        }
    };

    return (
        <dialog
            ref={ref}
            onClose={onClose}
            onClick={(event) => { if (event.target === ref.current) onClose(); }}
            onKeyDown={onKeyDown}
            aria-label={t('Search the guide')}
            className="prompt-dialog"
            style={{
                width: 'min(620px, calc(100vw - 32px))',
                padding: 0,
                border: `1px solid ${tokens.borderRaised}`,
                borderRadius: 16,
                background: tokens.panelRaised,
                boxShadow: tokens.raisedShadow,
                color: tokens.text,
                overflow: 'hidden',
                textAlign: 'start',
            }}
        >
            <input
                value={query}
                onInput={(event) => { setQuery(event.target.value); setCursor(0); list.current.scrollTop = 0; }}
                placeholder={t('Search the guide…')}
                aria-label={t('Search the guide')}
                style={{
                    width: '100%',
                    padding: '18px 20px',
                    background: 'transparent',
                    border: 'none',
                    borderBottom: `1px solid ${tokens.border}`,
                    color: tokens.text,
                    fontFamily: tokens.sans,
                    fontSize: 16,
                    outline: 'none',
                }}
            />

            <div ref={list} role="listbox" aria-label={t('Results')} style={{ maxHeight: 'min(52vh, 420px)', overflowY: 'auto' }}>
                {results.map((result, i) => (
                    <a
                        key={result.href}
                        href={result.href}
                        role="option"
                        aria-selected={i === cursor}
                        onMouseEnter={() => setCursor(i)}
                        style={{
                            display: 'block',
                            paddingBlock: 12,
                            paddingInline: '18px 20px',
                            borderBottom: `1px solid ${tokens.border}`,
                            // pillBg rather than a panel tone: the dialog already sits on the
                            // raised surface, so a flat panel colour reads as darker, not selected.
                            background: i === cursor ? tokens.pillBg : 'transparent',
                            borderInlineStart: `2px solid ${i === cursor ? tokens.accentText : 'transparent'}`,
                        }}
                    >
                        <div style={{ fontSize: 14, fontWeight: 600, color: tokens.text }}>
                            {result.href.includes('#') ? `${result.sub} / ${result.title}` : result.title}
                        </div>
                        <div style={{ fontSize: 12.5, color: tokens.textMuted, marginTop: 2, overflowWrap: 'anywhere' }}>{result.snippet}</div>
                    </a>
                ))}
                {results.length === 0 ? (
                    <div style={{ padding: '18px 20px', fontSize: 13.5, color: tokens.textMuted }}>
                        {query ? t('No guide page matches “{query}”.', { query }) : t('Type to search every guide page and section.')}
                    </div>
                ) : null}
            </div>

            <div style={{
                display: 'flex',
                gap: 16,
                padding: '10px 20px',
                borderTop: `1px solid ${tokens.border}`,
                fontFamily: tokens.mono,
                fontSize: 11,
                color: tokens.textMuted,
            }}
            >
                <span>{t('↑↓ navigate')}</span>
                <span>{t('↵ open')}</span>
                <span>{t('esc close')}</span>
            </div>
        </dialog>
    );
}
