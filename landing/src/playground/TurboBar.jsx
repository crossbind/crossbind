import { useEffect, useRef, useState } from 'react';
import { TURBO } from '../components/turbo.jsx';
import { visuallyHidden } from '../components/ui.jsx';
import { useI18n } from '../i18n/context.jsx';
import { Account, statusText } from './parts.jsx';
import { exampleGroups } from './exampleGroups.js';
import './turboBar.css';

// Turbo C++ drew each menu's first letter in red. Keep the full name on the button.
const Hotkey = ({ children }) => (
    <span>
        <span className="turbo-initial">{children[0]}</span>
        {children.slice(1)}
    </span>
);

// Both disclosures have the same dismissal and keyboard behaviour. Their positioning
// is entirely CSS so an open list follows resizing, font loading and RTL layout.
function Menu({ id, title, children }) {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    const trigger = useRef(null);
    const panel = useRef(null);

    function choose(action) {
        setOpen(false);
        trigger.current?.focus({ preventScroll: true });
        action?.();
    }

    useEffect(() => {
        if (!open) return undefined;
        const close = () => setOpen(false);
        const outside = (event) => {
            if (!ref.current?.contains(event.target)) close();
        };
        addEventListener('pointerdown', outside);
        // A click inside the preview's iframe never bubbles to this document.
        addEventListener('blur', close);
        return () => {
            removeEventListener('pointerdown', outside);
            removeEventListener('blur', close);
        };
    }, [open]);

    function move(step) {
        const buttons = [...panel.current.querySelectorAll('button:not(:disabled), a[href]')];
        const current = buttons.indexOf(document.activeElement);
        const next = current < 0 ? (step > 0 ? 0 : buttons.length - 1) : current + step;
        const target = buttons[next] ?? panel.current.querySelector('input') ?? buttons.at(step > 0 ? 0 : -1);
        target?.focus();
    }

    function keyDown(event) {
        if (event.isComposing) return;
        if (event.key === 'Escape' && open) {
            event.preventDefault();
            choose();
        } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            const step = event.key === 'ArrowDown' ? 1 : -1;
            if (open) move(step);
            else {
                setOpen(true);
                requestAnimationFrame(() => { if (panel.current) move(step); });
            }
        }
    }

    return (
        <div
            ref={ref}
            className="turbo-disclosure"
            onKeyDown={keyDown}
            onFocusOut={(event) => {
                if (event.relatedTarget && !ref.current?.contains(event.relatedTarget)) setOpen(false);
            }}
        >
            <button
                id={id}
                ref={trigger}
                type="button"
                className="turbo-command tap-target"
                aria-label={title}
                aria-expanded={open}
                aria-controls={open ? id + '-panel' : undefined}
                onClick={() => setOpen(!open)}
            >
                <Hotkey>{title}</Hotkey>
                <span className="turbo-caret" aria-hidden="true" />
            </button>
            {open && (
                <div ref={panel} id={id + '-panel'} className="turbo-dropdown">
                    {children(choose)}
                </div>
            )}
        </div>
    );
}

function ExamplePicker({ apps, samples, current, busy, onSelect }) {
    const i18n = useI18n();
    const { t } = i18n;
    const [query, setQuery] = useState('');
    const groups = exampleGroups(apps, samples, query, i18n);
    const list = useRef(null);
    const search = useRef(null);
    useEffect(() => {
        // Keep a touch keyboard from covering the list on opening.
        if (matchMedia('(pointer: fine)').matches && !list.current?.contains(document.activeElement)) {
            search.current?.focus({ preventScroll: true });
        }
    }, []);

    return (
        <>
            <input
                ref={search}
                type="search"
                value={query}
                className="turbo-search"
                aria-label={t('Search')}
                placeholder={t('Search')}
                autoComplete="off"
                spellCheck={false}
                onInput={(event) => {
                    setQuery(event.currentTarget.value);
                    list.current.scrollTop = 0;
                }}
                onKeyDown={(event) => {
                    if (event.key !== 'Enter' || event.isComposing) return;
                    event.preventDefault();
                    event.stopPropagation();
                    list.current.querySelector('button:not(:disabled)')?.click();
                }}
            />
            <div className="turbo-options" ref={list}>
                {groups.map(({ id, title, entries }) => (
                    <section key={id} aria-label={title}>
                        <div className="turbo-category" aria-hidden="true">
                            <strong>{title}</strong><span>{entries.length}</span>
                        </div>
                        {entries.map((entry) => (
                            <button
                                key={entry.id}
                                className="turbo-option"
                                type="button"
                                disabled={busy}
                                aria-current={entry.id === current ? 'true' : undefined}
                                onClick={() => onSelect(entry.id)}
                            >
                                <span aria-hidden="true">{entry.id === current ? '✓' : ''}</span>
                                {entry.label}
                            </button>
                        ))}
                    </section>
                ))}
                {!groups.length && <div className="turbo-category" role="status">{t('Results')} · 0</div>}
            </div>
        </>
    );
}

export default function TurboBar({
    tokens, phase, session, ready, runOff, prebuilt, samples, apps, app, sample, edited,
    preview, onPreview, onRun, onStop, onSelectSample, onNewFile, onReset, onAddPackage, onSignOut,
}) {
    const i18n = useI18n();
    const { t } = i18n;
    const busy = phase !== 'idle';
    const running = phase === 'running';
    const runLabel = running ? t('Stop') : t('Run');
    const name = t(sample.title);
    const status = app ? '' : statusText(phase, session, prebuilt, i18n);
    const bar = { ...tokens, text: TURBO.black, textDim: TURBO.black, accentText: TURBO.black };
    const account = !app && <Account tokens={bar} session={session} onSignOut={onSignOut} />;
    return (
        <div className="turbo-bar" style={{ fontFamily: tokens.mono }}>
            <h1 style={visuallyHidden}>{t('Playground')}</h1>
            <Menu id="turbo-file-menu" title={t('File')}>
                {(choose) => (
                    <div className="turbo-options">
                        <div className="turbo-category"><strong>{name}</strong></div>
                        <button type="button" disabled={busy} onClick={() => choose(onNewFile)}>{t('New file…')}</button>
                        {!app && <button type="button" disabled={busy} onClick={() => choose(onAddPackage)}>{t('Add package')}</button>}
                        <button type="button" disabled={busy || !edited} onClick={() => choose(onReset)}>{t('Reset sample')}</button>
                        {!app && (
                            <div className="turbo-details">
                                <div>{status}</div>
                                <div className="turbo-account-small">{account}</div>
                            </div>
                        )}
                    </div>
                )}
            </Menu>
            <Menu id="turbo-examples-menu" title={t('Examples')}>
                {(choose) => (
                    <ExamplePicker
                        apps={apps}
                        samples={samples}
                        current={sample.id}
                        busy={busy}
                        onSelect={(id) => choose(() => onSelectSample(id))}
                    />
                )}
            </Menu>
            <span className="turbo-run" title={runOff || (busy ? status : undefined)}>
                <button
                    type="button"
                    onClick={running ? onStop : onRun}
                    disabled={!running && !ready}
                    aria-label={runLabel}
                    aria-keyshortcuts="Control+Enter Meta+Enter"
                    className="turbo-command tap-target"
                >
                    <span className="turbo-run-icon" data-running={running} aria-hidden="true" />
                    {/* Both labels occupy the same track, keeping Run and Stop the same width. */}
                    <span className="turbo-run-label" aria-hidden="true">
                        <span data-active={!running}><Hotkey>{t('Run')}</Hotkey></span>
                        <span data-active={running}><Hotkey>{t('Stop')}</Hotkey></span>
                    </span>
                </button>
            </span>
            {app && (
                <button
                    type="button"
                    className="turbo-command turbo-preview-command"
                    onClick={onPreview}
                    aria-pressed={preview}
                    aria-label={t('Preview')}
                >
                    <Hotkey>{t('Preview')}</Hotkey>
                </button>
            )}
            <span className="turbo-current" title={name}><bdi>{name}</bdi></span>
            <span className="turbo-status" aria-live="polite" title={status}>{status}</span>
            {!app && <div className="turbo-account-wide">{account}</div>}
        </div>
    );
}
