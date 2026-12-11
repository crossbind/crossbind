import { inline } from '../../../tooling/learn/src/inline.jsx';
import { SideLink } from '../components/side.jsx';
import { EXTENSIONS_URL } from '../data.js';
import { useActiveHeading } from '../docs/DocLayout.jsx';
import { useI18n } from '../i18n/context.jsx';
import { catalogEntryOf } from '../pages/extensions.js';
import { AddLine, licenseTerms, Platforms, RoleBadge, VersionPill } from './RegistryCard.jsx';

// A library's or an extension's page, laid out as a registry's package page: where its row is on /extensions/, its
// name, version, role and lede, and the line that adds it or what brings it; under that its README, with its facts,
// links and sections at the side. Up to 900px the side comes first and leaves its sections out (styles.css).

function Head({ tokens, page, group, category, row }) {
    const { t, href } = useI18n();
    return (
        <header className="package-head" style={{ borderBottom: `1px solid ${tokens.border}` }}>
            <div className="package-trail" style={{ color: tokens.textMuted }}>
                <a href={href(EXTENSIONS_URL)} style={{ color: tokens.textDim }}>{t('Extensions')}</a>
                <span aria-hidden="true">/</span>
                <a href={href(`${EXTENSIONS_URL}#${group.id}`)} style={{ color: tokens.textDim }}>{t(group.label)}</a>
                <span aria-hidden="true">/</span>
                <span>{t(category.label)}</span>
            </div>
            <div className="package-title">
                <h1 style={{ color: tokens.text }}>
                    <span className="ltr">{page.title}</span>
                </h1>
                {row.version ? <VersionPill tokens={tokens} version={row.version} /> : null}
                <RoleBadge tokens={tokens} role={row.role} />
            </div>
            {page.lede ? <p className="package-lede" style={{ color: tokens.textDim }}>{inline(page.lede, tokens)}</p> : null}
            {row.install ? <AddLine tokens={tokens} command={row.install} /> : null}
            {!row.install && row.includedBy ? (
                <p className="package-included" style={{ border: `1px solid ${tokens.border}`, color: tokens.textDim }}>
                    {t('Included with {name}', { name: row.includedBy })}
                </p>
            ) : null}
        </header>
    );
}

function Facts({ tokens, page, row, licenseHref }) {
    const { t } = useI18n();
    const label = { color: tokens.textMuted };
    const external = { target: '_blank', rel: 'noreferrer', style: { color: tokens.accentText } };
    return (
        <dl className="package-facts" style={{ color: tokens.text }}>
            <div>
                <dt className="package-label" style={label}>{t('Platforms')}</dt>
                <dd><Platforms tokens={tokens} row={row} /></dd>
            </div>
            <div>
                <dt className="package-label" style={label}>{t('Package')}</dt>
                <dd><code className="ltr" style={{ fontFamily: tokens.mono, fontSize: 12.5 }}>{row.package}</code></dd>
            </div>
            {row.license ? (
                <div>
                    <dt className="package-label" style={label}>{t('License')}</dt>
                    <dd style={{ fontFamily: tokens.mono, fontSize: 12.5 }}>
                        {licenseHref ? (
                            <a href={licenseHref} {...external}>
                                <span className="ltr">{licenseTerms(row.license)}</span> <span className="flips">↗</span>
                            </a>
                        ) : <span className="ltr">{licenseTerms(row.license)}</span>}
                    </dd>
                </div>
            ) : null}
            <div>
                <dt className="package-label" style={label}>{t('Links')}</dt>
                <dd className="package-facts-links">
                    {page.links.map((link) => (
                        <a key={link.href} href={link.href} {...external}>
                            {link.label} <span className="flips">↗</span>
                        </a>
                    ))}
                </dd>
            </div>
        </dl>
    );
}

function Sections({ tokens, headings }) {
    const { t } = useI18n();
    const active = useActiveHeading(headings);
    if (headings.length === 0) return null;
    return (
        <nav className="package-sections" aria-label={t('On this page')} style={{ borderTop: `1px solid ${tokens.border}` }}>
            <div className="package-label" style={{ color: tokens.textMuted }}>{t('On this page')}</div>
            {headings.map((heading) => (
                <SideLink key={heading.id} tokens={tokens} href={`#${heading.id}`} label={heading.text} active={heading.id === active} current="location" />
            ))}
        </nav>
    );
}

export default function PackagePage({
    tokens, page, licenseHref = null, children,
}) {
    const { group, category, row } = catalogEntryOf(`${page.path}/`);
    const headings = page.blocks.filter((block) => block.type === 'h2' && block.id);
    return (
        <main id="content" className="package-page" style={{ padding: '40px var(--content-x) 80px' }}>
            <Head tokens={tokens} page={page} group={group} category={category} row={row} />
            <div className="package-body">
                <aside className="package-side">
                    <Facts tokens={tokens} page={page} row={row} licenseHref={licenseHref} />
                    <Sections tokens={tokens} headings={headings} />
                </aside>
                <div className="package-main">{children}</div>
            </div>
        </main>
    );
}
