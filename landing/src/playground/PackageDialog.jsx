import { useEffect, useRef, useState } from 'react';
import { PACKAGES, conflictingPackage } from '../../../tooling/playground/compiler/packages.js';
import { MAX_PACKAGES } from '../../../tooling/playground/compiler/validate.js';
import Tabs from '../components/Tabs.jsx';
import { TURBO, TitlePart, turboTokens } from '../components/turbo.jsx';
import { useI18n } from '../i18n/context.jsx';
import { msg } from '../i18n/index.js';
import { highlight } from '../../../tooling/learn/src/highlight.jsx';
import { PORTS } from '../ports/catalog.js';
import { SOURCE_LABELS } from './ProjectPanel.jsx';
import { canAddPackage, usageOf } from '../../../tooling/learn/src/project.js';

// The packages a project may use (tooling/playground/compiler/packages.js), by where they come from. Adding one that
// main.js imports writes its import into main.js; one the C++ includes shows the #include to copy. A package leaves
// the project from the side panel. The Turbo look draws this as a Turbo Vision dialog; what it does is the same.

const SOURCES = Object.freeze([
    { id: 'port', label: msg('crossbind libraries') },
    { id: 'crate', label: 'crates.io' },
    { id: 'conan', label: 'ConanCenter' },
]);

const HIDDEN = {
    position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap',
};

// A summary is searched in the page's language, as the list shows it.
const matches = (pkg, query, { lang, t }) => `${pkg.name} ${t(pkg.summary)}`.toLocaleLowerCase(lang).includes(query.trim().toLocaleLowerCase(lang));

// A port's own version is its library's (the Libraries catalog), not its npm package's.
const MAX_HEIGHT = 'min(80vh, 680px)';

const versionOf = (pkg) => (pkg.source === 'port' ? PORTS.find(({ family }) => family === pkg.name)?.nativeVersion : null) ?? pkg.version;

function modernLook(tokens, t) {
    return {
        code: tokens,
        dialog: {
            border: `1px solid ${tokens.borderRaised}`, borderRadius: 14, background: tokens.panelRaised, boxShadow: tokens.raisedShadow, color: tokens.text, fontFamily: tokens.sans,
        },
        input: {
            color: tokens.text, background: tokens.panel, border: `1px solid ${tokens.borderStrong}`, borderRadius: 8,
        },
        list: { borderTop: `1px solid ${tokens.border}` },
        row: (added) => ({ borderBottom: `1px solid ${tokens.border}`, background: added ? tokens.pillBg : 'transparent' }),
        dim: tokens.textDim,
        muted: tokens.textMuted,
        link: tokens.accentText,
        tab: undefined,
        tabLabel: (label, count) => `${label} ${count}`,
        add: (added) => ({
            label: added ? t('Added') : t('Add'), style: { borderRadius: 7, border: `1px solid ${tokens.borderStrong}`, color: added ? tokens.accentText : tokens.text },
        }),
        usage: {
            background: tokens.codeBg, border: `1px solid ${tokens.border}`, borderRadius: 8, color: tokens.codeText,
        },
    };
}

function turboLook(tokens) {
    return {
        code: turboTokens(tokens),
        // The frame sits inside the dialog's gray, as Turbo Vision's did, so the title on it stays within the dialog.
        dialog: {
            border: 'none', borderRadius: 0, padding: '11px 6px 6px', background: TURBO.gray, boxShadow: `16px 16px 0 ${TURBO.black}`, color: TURBO.black, fontFamily: tokens.mono, overflow: 'visible',
        },
        // As tall as the dialog at most, less its 11px and 6px of padding.
        frame: { border: `3px double ${TURBO.white}`, maxHeight: `calc(${MAX_HEIGHT} - 17px)` },
        input: {
            color: TURBO.white, background: TURBO.blue, border: 'none', borderRadius: 0,
        },
        list: { background: TURBO.cyan, margin: '0 20px' },
        row: () => ({ background: 'transparent' }),
        dim: TURBO.black,
        muted: TURBO.black,
        link: TURBO.black,
        tab: () => ({
            background: 'none', border: 'none', borderRadius: 0, padding: 0, paddingInlineEnd: 12, color: TURBO.black,
        }),
        tabLabel: (label, count, selected) => `${selected ? '(•)' : '( )'} ${label} ${count}`,
        add: (added) => ({ label: added ? '[X]' : '[ ]', style: { border: 'none', borderRadius: 0, color: TURBO.black } }),
        usage: {
            background: TURBO.blue, border: 'none', borderRadius: 0, color: TURBO.yellow,
        },
    };
}

function Usage({ look, pkg }) {
    const { t } = useI18n();
    const [copied, setCopied] = useState(false);
    const { inMain, line } = usageOf(pkg);
    const copy = () => navigator.clipboard?.writeText(line).then(() => setCopied(true), () => undefined);
    return (
        <div style={{ padding: '14px 20px 18px' }}>
            <div style={{
                display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 12, color: look.muted, marginBottom: 6,
            }}
            >
                <span>{inMain ? t('Goes into main.js when you add {name}', { name: pkg.name }) : t('Goes into your C++ under native/')}</span>
                <button type="button" onClick={copy} style={{ background: 'none', border: 'none', padding: 0, font: 'inherit', color: look.link, cursor: 'pointer' }}>
                    {copied ? t('Copied') : t('Copy')}
                </button>
            </div>
            <div className="ltr" style={{
                fontFamily: look.code.mono, fontSize: 12.5, padding: '9px 12px', whiteSpace: 'pre', overflowX: 'auto', ...look.usage,
            }}
            >
                {highlight(line, look.code)}
            </div>
        </div>
    );
}

export default function PackageDialog({
    tokens, turbo = false, open, project, onAdd, onClose,
}) {
    const i18n = useI18n();
    const { t } = i18n;
    const ref = useRef(null);
    const [query, setQuery] = useState('');
    const [source, setSource] = useState(SOURCES[0].id);
    const [chosen, setChosen] = useState(null);
    const look = turbo ? turboLook(tokens) : modernLook(tokens, t);

    // Native <dialog>, so the focus trap, Escape and inertness come from the platform.
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (open && !el.open) el.showModal();
        if (!open && el.open) el.close();
    }, [open]);

    const found = PACKAGES.filter((pkg) => matches(pkg, query, i18n));
    const shown = found.filter((pkg) => pkg.source === source);
    const focused = shown.find((pkg) => pkg.id === chosen) ?? shown[0];
    const full = !canAddPackage(project);
    const tabs = SOURCES.map(({ id, label }) => ({ id, label: look.tabLabel(t(label), found.filter((pkg) => pkg.source === id).length, id === source) }));

    return (
        <dialog
            ref={ref}
            onClose={onClose}
            onClick={(event) => {
                if (event.target === ref.current) onClose();
            }}
            aria-labelledby="package-dialog-title"
            className="prompt-dialog"
            style={{
                width: 'min(600px, calc(100vw - 32px))', maxHeight: MAX_HEIGHT, padding: 0, overflow: 'hidden', ...look.dialog,
            }}
        >
            <div style={{
                position: 'relative', display: 'flex', flexDirection: 'column', maxHeight: 'inherit', ...look.frame,
            }}
            >
                {turbo && <TitlePart background={TURBO.gray} color={TURBO.white} style={{ left: '50%', top: -14, transform: 'translateX(-50%)' }}>{t('Add package')}</TitlePart>}
                <div style={{ display: 'flex', alignItems: 'center', padding: turbo ? '18px 20px 10px' : '18px 20px 12px' }}>
                    <h2 id="package-dialog-title" style={{ margin: 0, fontSize: 16, fontWeight: 600, ...(turbo ? HIDDEN : {}) }}>
                        {t('Add a package')}
                    </h2>
                    {!turbo && <span style={{ flex: 1 }} />}
                    {!turbo && <button type="button" onClick={onClose} aria-label={t('Close')} style={{ background: 'none', border: 'none', padding: 4, fontSize: 18, color: look.dim, cursor: 'pointer' }}>×</button>}
                </div>
                <div style={{ padding: '0 20px' }}>
                    <input
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder={t('Search')}
                        aria-label={t('Search packages')}
                        spellcheck={false}
                        style={{
                            width: '100%', boxSizing: 'border-box', padding: '8px 12px', fontFamily: tokens.mono, fontSize: 13, ...look.input,
                        }}
                    />
                </div>
                <Tabs tokens={tokens} label={t('Where packages come from')} tabs={tabs} panelId="package-list" active={source} onSelect={setSource} tabStyle={look.tab} style={{ padding: '12px 20px 8px', margin: 0, flexWrap: 'wrap' }} />
                <ul
                    role="tabpanel"
                    id="package-list"
                    aria-labelledby={`package-list-${source}`}
                    style={{
                        listStyle: 'none', margin: 0, padding: 0, overflowY: 'auto', flex: 1, minHeight: 0, ...look.list,
                    }}
                >
                    {shown.map((pkg) => {
                        const added = project.packages.includes(pkg.id);
                        const conflict = conflictingPackage(project.packages, pkg.id);
                        const disabled = full || Boolean(conflict);
                        const add = look.add(added);
                        return (
                            // The Turbo rows' grid is in styles.css (.turbo-package), which stacks them on a phone.
                            <li
                                key={pkg.id}
                                className={turbo ? 'turbo-package' : undefined}
                                onFocus={() => setChosen(pkg.id)}
                                onMouseEnter={() => setChosen(pkg.id)}
                                style={{
                                    ...(turbo ? {} : {
                                        display: 'grid', gridTemplateColumns: '120px minmax(0, 1fr) auto', gap: 12, alignItems: 'center',
                                    }),
                                    padding: turbo ? '2px 8px' : '9px 20px',
                                    ...look.row(added),
                                }}
                            >
                                <span className="package-name" style={{ fontFamily: tokens.mono, fontSize: 13, fontWeight: turbo ? 400 : 600 }}>{pkg.name}</span>
                                <span className="package-summary" style={{ fontSize: 13, color: look.dim }}>
                                    {conflict ? t('Choose one source for zlib. Remove {id} first.', { id: conflict }) : t(pkg.summary)}
                                    <span className="package-version" style={{ color: look.muted, fontSize: 12 }}>{` · ${versionOf(pkg)}`}</span>
                                </span>
                                {added ? (
                                    <span className="package-add" style={{
                                        fontSize: 12.5, fontFamily: turbo ? tokens.mono : 'inherit', padding: turbo ? 0 : '4px 12px', ...add.style, border: 'none',
                                    }}
                                    >
                                        <span aria-hidden={turbo}>{add.label}</span>
                                        {turbo && <span style={HIDDEN}>{t('Added')}</span>}
                                    </span>
                                ) : (
                                    <button
                                        type="button"
                                        aria-label={t('Add {name}', { name: pkg.name })}
                                        disabled={disabled}
                                        onClick={() => {
                                            setChosen(pkg.id);
                                            onAdd(pkg.id);
                                        }}
                                        className="tap-target package-add"
                                        style={{
                                            fontSize: 12.5, fontFamily: turbo ? tokens.mono : 'inherit', padding: turbo ? 0 : '4px 12px', background: 'transparent', cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.55 : 1, ...add.style,
                                        }}
                                    >
                                        {add.label}
                                    </button>
                                )}
                            </li>
                        );
                    })}
                    {shown.length === 0 && <li style={{ padding: '14px 20px', fontSize: 13, color: look.muted }}>{t('No {source} package matches.', { source: t(SOURCE_LABELS[source]) })}</li>}
                </ul>
                {full && <p style={{ margin: 0, padding: '10px 20px 0', fontSize: 12.5, color: look.muted }}>{t('A project uses {count} packages at most.', { count: MAX_PACKAGES })}</p>}
                {focused && <Usage key={focused.id} look={look} pkg={focused} />}
                {turbo && (
                    <div style={{ display: 'flex', justifyContent: 'center', padding: '0 20px 18px' }}>
                        <button type="button" onClick={onClose} style={{
                            fontFamily: tokens.mono, fontSize: 13, padding: '0 18px', border: 'none', background: TURBO.green, color: TURBO.black, boxShadow: `6px 6px 0 ${TURBO.black}`, cursor: 'pointer',
                        }}
                        >
                            {t('OK')}
                        </button>
                    </div>
                )}
                {/* Turbo Vision's close box, last so the dialog still opens with the search focused. */}
                {turbo && (
                    <button type="button" onClick={onClose} aria-label={t('Close')} className="turbo-close" style={{
                        position: 'absolute', insetInlineStart: 8, top: -14, padding: '0 4px', border: 'none', color: TURBO.white, font: 'inherit', lineHeight: 'inherit', whiteSpace: 'pre', cursor: 'pointer',
                    }}
                    >
                        [<span>■</span>]
                    </button>
                )}
            </div>
        </dialog>
    );
}
