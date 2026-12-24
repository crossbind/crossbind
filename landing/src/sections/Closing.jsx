import COMPARE_PAGE from '../compare/index.js';
import { AUTHOR_URL } from '../data.js';
import { useI18n } from '../i18n/context.jsx';
import { msg } from '../i18n/index.js';
import LICENSE_PAGE from '../pages/license.js';
import PRIVACY_PAGE from '../pages/privacy.js';
import SUPPORT_PAGE from '../pages/support.js';
import TERMS_PAGE from '../pages/terms.js';

// Docs, Libraries, the changelog (version menu) and GitHub sit in the navbar on every page, so the
// footer keeps only what the navbar lacks.
const LINKS = [
    { label: msg('MIT License'), href: LICENSE_PAGE.href },
    { label: msg('Compare'), href: COMPARE_PAGE.href },
    { label: msg('Support'), href: SUPPORT_PAGE.href },
    { label: msg('Privacy'), href: PRIVACY_PAGE.href },
    { label: msg('Terms'), href: TERMS_PAGE.href },
];

export default function Closing({ tokens }) {
    const { t, href } = useI18n();

    return (
        <footer id="footer" style={{
            padding: '40px var(--content-x)',
            borderTop: `1px solid ${tokens.border}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
            color: tokens.textMuted,
            fontSize: 12,
        }}
        >
            <span>
                {/* Keeps the name with the year; the line breaks at "and" instead. */}
                <span style={{ whiteSpace: 'nowrap' }}>
                    {'© 2026 '}
                    <a href={AUTHOR_URL} style={{ color: tokens.textDim }}>Buğra Sarı</a>
                </span>
                {` ${t('and crossbind contributors')}`}
            </span>
            <nav aria-label={t('Footer')} style={{ display: 'flex', flexWrap: 'wrap', gap: 18 }}>
                {LINKS.map((link) => (
                    <a
                        key={link.href}
                        href={href(link.href)}
                        className="tap-target"
                        style={{ color: tokens.textDim }}
                    >
                        {t(link.label)}
                    </a>
                ))}
            </nav>
        </footer>
    );
}
