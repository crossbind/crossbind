import Article from '../guide/Article.jsx';
import { useI18n } from '../i18n/context.jsx';
import { DEFAULT_LANGUAGE } from '../i18n/index.js';
import { inline } from '../../../tooling/learn/src/inline.jsx';

// Privacy and License stand alone, so they get one column: the sidebar and the rails belong to the guide.
export default function DocumentPage({ tokens, page }) {
    const { lang, t } = useI18n();
    // A page whose English is the binding text says so, with a link to it, in every other language: the one link of a
    // translated page that leaves its language on purpose, so it says where it goes (hreflang).
    const notice = page.bindingInEnglish && lang !== DEFAULT_LANGUAGE ? [{
        type: 'callout',
        text: t('This translation is for information only; the [English text]({href}) is binding.', { href: page.href }),
        hreflang: DEFAULT_LANGUAGE,
    }] : [];
    return (
        <main id="content" style={{ padding: '32px var(--content-x) 80px' }}>
            <div style={{ maxWidth: 760 }}>
                <h1 style={{ fontSize: 'clamp(30px, 4.5vw, 44px)', fontWeight: 600, letterSpacing: -1.5, lineHeight: 1.1, margin: '0 0 14px', color: tokens.text }}>{page.title}</h1>
                <p style={{ fontSize: 16.5, lineHeight: 1.65, color: tokens.textDim, margin: '0 0 34px' }}>{inline(page.lede, tokens)}</p>
                <Article tokens={tokens} blocks={[...notice, ...page.blocks]} />
            </div>
        </main>
    );
}
