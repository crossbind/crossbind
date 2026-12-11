import { Fragment, useState } from 'react';
import { inline } from '../../../tooling/learn/src/inline.jsx';
import { useI18n } from '../i18n/context.jsx';
import { msg } from '../i18n/index.js';
import { BUILD_ROLES, PLATFORMS, ROLES } from './registry.js';

// A package's card on /extensions/ (pages/ExtensionsPage.jsx): its name opening its page, its version, what it is and
// its license; its npm name and where it sits; one line of what it does; the platforms it runs on and the line that adds
// it, or what brings it. The name's link covers the card; the copy button and a community package's links sit above it.

const COPIED_MS = 1500;

const COMMUNITY_NOTE = msg('Published by someone other than crossbind, which does not review it');

// What a community package's marks say, on hover and to a screen reader.
const MARKS = {
    provenance: { label: msg('Provenance'), note: msg('npm holds a provenance attestation: a CI workflow built it from its public repository') },
    outdated: { label: msg('Outdated'), note: msg('Its crossbind range, {range}, takes neither this version of crossbind nor the stable release it leads to') },
};

const HIDDEN = { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' };

// An SPDX expression breaks only between its terms, never inside `GPL-2.0-or-later`.
export const licenseTerms = (expression) =>
    expression.split(' ').map((term, index) => (
        <Fragment key={index}>
            {index ? ' ' : ''}
            <span style={{ whiteSpace: 'nowrap' }}>{term}</span>
        </Fragment>
    ));

function CopyIcon({ isDone }) {
    return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {isDone ? <path d="M5 12l5 5 9-10" /> : (
                <>
                    <rect x="9" y="9" width="12" height="12" rx="2" />
                    <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                </>
            )}
        </svg>
    );
}

export function AddLine({ tokens, command }) {
    const { t } = useI18n();
    const [isCopied, setCopied] = useState(false);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(command);
            setCopied(true);
            setTimeout(() => setCopied(false), COPIED_MS);
        } catch {
            // The clipboard is blocked outside a secure context; the line stays selectable.
        }
    };

    return (
        <div className="registry-command ltr" style={{ border: `1px solid ${tokens.border}`, background: tokens.codeBg }}>
            <code style={{ fontFamily: tokens.mono, fontSize: 12.5, color: tokens.codeText }}>
                <span aria-hidden="true" style={{ color: tokens.textMuted }}>$ </span>
                {command}
            </code>
            <button type="button" onClick={copy} aria-label={t('Copy: {command}', { command })} title={t('Copy: {command}', { command })} style={{ color: isCopied ? tokens.accentText : tokens.textMuted }}>
                <CopyIcon isDone={isCopied} />
            </button>
            <span aria-live="polite" style={HIDDEN}>{isCopied ? t('Copied') : ''}</span>
        </div>
    );
}

export function Platforms({ tokens, row }) {
    const { t } = useI18n();
    const chip = { background: tokens.pillBg, border: `1px solid ${tokens.border}`, color: tokens.textDim };
    if (BUILD_ROLES.includes(row.role)) return <span className="registry-chip" style={{ ...chip, color: tokens.textMuted }}>{t('Build time')}</span>;
    if (!row.platforms) return <span />;
    return (
        <ul className="registry-chips">
            {PLATFORMS.filter(({ id }) => row.platforms.includes(id)).map(({ id, label }) => (
                <li key={id} className="registry-chip" style={chip}>{label}</li>
            ))}
        </ul>
    );
}

export function VersionPill({ tokens, version }) {
    return (
        <span className="registry-version ltr" style={{ fontFamily: tokens.mono, fontSize: 12.5, color: tokens.accentText, background: `color-mix(in srgb, ${tokens.accent} 12%, transparent)` }}>
            {version}
        </span>
    );
}

export function RoleBadge({ tokens, role, note = null }) {
    const { t } = useI18n();
    const label = t(ROLES[role]);
    return (
        <span className="registry-role" title={note ?? undefined} aria-label={note ? `${label}: ${note}` : undefined} style={{ border: `1px solid ${tokens.border}`, color: tokens.textDim }}>
            {label}
        </span>
    );
}

function Marks({ tokens, row }) {
    const { t } = useI18n();
    return row.marks
        .filter((mark) => MARKS[mark])
        .map((mark) => {
            const note = t(MARKS[mark].note, { range: row.range });
            return (
                <span key={mark} className="registry-role" title={note} aria-label={`${t(MARKS[mark].label)}: ${note}`} style={{ border: `1px solid ${tokens.border}`, color: tokens.warn }}>
                    {t(MARKS[mark].label)}
                </span>
            );
        });
}

export default function RegistryCard({ tokens, row }) {
    const { t, href } = useI18n();
    const isCommunity = row.kind === 'community';
    const external = { target: '_blank', rel: 'noopener noreferrer nofollow ugc' };
    const mono = { fontFamily: tokens.mono, fontSize: 12.5 };
    const hasPackage = Boolean(row.package) && row.package !== row.name;

    return (
        <li className="registry-card" style={{ borderBottom: `1px solid ${tokens.border}` }}>
            <div className="registry-card-head">
                <a className="registry-name" href={isCommunity ? row.href : href(row.href)} {...(isCommunity ? external : {})} style={{ color: tokens.text }}>
                    {row.name}
                </a>
                {row.version ? <VersionPill tokens={tokens} version={row.version} /> : null}
                <RoleBadge tokens={tokens} role={row.role} note={isCommunity ? t(COMMUNITY_NOTE) : null} />
                {isCommunity ? <Marks tokens={tokens} row={row} /> : null}
                {row.license ? <span className="registry-license ltr" style={{ ...mono, color: tokens.textMuted }}>{licenseTerms(row.license)}</span> : null}
            </div>
            <div className="registry-place" style={{ ...mono, color: tokens.textMuted }}>
                {hasPackage ? <span className="ltr">{row.package}</span> : null}
                {hasPackage ? ' · ' : null}
                <span>{row.place}</span>
                {row.links?.map((link) => (
                    <a key={link.href} href={link.href} className="registry-above" style={{ color: tokens.accentText, marginInlineStart: 10 }} {...external}>
                        {t('Source')}
                    </a>
                ))}
            </div>
            <p className="registry-summary" style={{ color: tokens.textDim }}>
                {isCommunity ? <span dir="auto">{row.summary}</span> : inline(row.summary, tokens)}
            </p>
            <div className="registry-card-foot">
                <Platforms tokens={tokens} row={row} />
                {row.install ? <AddLine tokens={tokens} command={row.install} /> : null}
                {!row.install && row.includedBy ? (
                    <span className="registry-included" style={{ fontSize: 13, color: tokens.textMuted }}>
                        {t('Included with {name}', { name: row.includedBy })}
                    </span>
                ) : null}
            </div>
        </li>
    );
}
