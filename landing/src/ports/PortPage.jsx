import LibraryApps from '../apps/LibraryApps.jsx';
import Article from '../guide/Article.jsx';
import { useI18n } from '../i18n/context.jsx';
import { inline } from '../../../tooling/learn/src/inline.jsx';
import ExtensionLayout from '../extensions/ExtensionLayout.jsx';

// /extensions/<family>/: what the library is, how to install it on each platform, its live apps, its
// examples and its command-line tools, in that order, in the extensions' doc shell (extensions/ExtensionLayout.jsx).

// A fact with a page of its own, like the license, links it the way the row's other links do.
export function Fact({ tokens, label, value, href }) {
    const shown = <code style={{ fontFamily: tokens.mono, fontSize: 12.5, color: href ? tokens.accentText : tokens.text }}>{value}</code>;
    return (
        <span>
            {`${label} `}
            {href ? (
                <a href={href} target="_blank" rel="noreferrer" className="tap-target" style={{ gap: 4, color: tokens.accentText }}>
                    {shown}
                    <span className="flips">↗</span>
                </a>
            ) : shown}
        </span>
    );
}

// What a catalog entry's page opens with: its title, its lede, and its facts with its links.
export function DetailHead({ tokens, page, facts }) {
    return (
        <>
            <h1
                style={{
                    fontSize: 'clamp(36px, 5vw, 54px)',
                    fontWeight: 600,
                    letterSpacing: -2,
                    lineHeight: 1.02,
                    margin: '0 0 14px',
                    color: tokens.text,
                    // A package's name, as @crossbind/extension-react-native-ios, is wider than a phone.
                    overflowWrap: 'anywhere',
                }}
            >
                <span className="ltr">{page.title}</span>
            </h1>
            {page.lede ? (
                <p style={{ fontSize: 17, lineHeight: 1.65, color: tokens.textDim, margin: '0 0 14px', maxWidth: 760 }}>{inline(page.lede, tokens)}</p>
            ) : null}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '6px 20px', fontSize: 13.5, color: tokens.textMuted }}>
                {facts}
                {page.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="tap-target" style={{ color: tokens.accentText }}>
                        <span>{`${link.label} `}<span className="flips">↗</span></span>
                    </a>
                ))}
            </div>
        </>
    );
}

// The page of one entry of a list that has no layout of its own, as /packages/<name>/: the way back, its head, then
// what the page holds.
export function DetailPage({ tokens, page, back, facts, children }) {
    return (
        <main id="content">
            <section style={{ padding: '40px var(--content-x) 80px' }}>
                <div style={{ maxWidth: 1040 }}>
                    <div style={{ marginBottom: 18 }}>
                        <a href={back.href} className="tap-target" style={{ fontSize: 13.5, color: tokens.textDim }}>
                            <span><span className="flips">←</span>{` ${back.label}`}</span>
                        </a>
                    </div>
                    <DetailHead tokens={tokens} page={page} facts={facts} />
                    {children}
                </div>
            </section>
        </main>
    );
}

export default function PortPage({ tokens, page }) {
    const { t } = useI18n();
    const { port } = page;
    const apps = page.blocks.findIndex((block) => block.type === 'apps');
    const before = apps === -1 ? page.blocks : page.blocks.slice(0, apps);
    const after = apps === -1 ? [] : page.blocks.slice(apps + 1);
    const facts = (
        <>
            <Fact tokens={tokens} label={t('Version')} value={port.nativeVersion} />
            <Fact tokens={tokens} label={t('License')} value={port.license} href={port.licenseUrl} />
        </>
    );
    return (
        <ExtensionLayout tokens={tokens} page={page} group="libraries">
            <DetailHead tokens={tokens} page={page} facts={facts} />
            <Article tokens={tokens} blocks={before} />
            {apps === -1 ? null : <LibraryApps tokens={tokens} family={port.family} name={port.name} />}
            <Article tokens={tokens} blocks={after} />
        </ExtensionLayout>
    );
}
