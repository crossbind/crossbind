import CommandChip from '../components/CommandChip.jsx';
import PackagePage from '../extensions/PackagePage.jsx';
import Article from '../guide/Article.jsx';
import { useI18n } from '../i18n/context.jsx';
import { commandsFor, serviceTemplateFor } from './examples.js';

// /extensions/<name>/ (pages/extensions.js): one extension's README in a package page (extensions/PackagePage.jsx), as
// its library's page is a library's.
export default function ExtensionPage({ tokens, page }) {
    const { t } = useI18n();
    const demo = serviceTemplateFor(page.slug);
    return (
        <PackagePage tokens={tokens} page={page}>
            {demo && (
                <section style={{ marginBottom: 28 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                        <strong style={{ color: tokens.text }}>{t(demo.title)}</strong>
                        <a className="tap-target" href={`${demo.source}/services/${page.slug}`} style={{ color: tokens.accentText }}>{t('Source on GitHub →')}</a>
                    </div>
                    <div style={{ display: 'grid', gap: 8 }}>
                        {commandsFor(demo).map((command) => <CommandChip key={command} tokens={tokens} command={command} />)}
                    </div>
                </section>
            )}
            <Article tokens={tokens} blocks={page.blocks} />
        </PackagePage>
    );
}
