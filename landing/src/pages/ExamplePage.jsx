import { inline } from '../../../tooling/learn/src/inline.jsx';
import { megabytes } from '../apps/AppCard.jsx';
import { appOf } from '../apps/appList.js';
import AppTile from '../apps/AppTile.jsx';
import { libraryApps } from '../apps/LibraryApps.jsx';
import { LIBRARY_APPS } from '../apps/registry.jsx';
import { libraryHref } from '../data.js';
import { AddLine } from '../extensions/RegistryCard.jsx';
import { useI18n } from '../i18n/context.jsx';
import { liveDemo, loadDemo } from '../live/runtime.js';
import { groupApps } from './examples.js';
import { catalogEntryOf } from './extensions.js';

// /examples/<app>/ (pages/examples.js): one library app on a page of its own. Where it is on /examples/, its title,
// the library it runs and the line that adds that library, then the app, and under it every app of the library.
export default function ExamplePage({ tokens, page }) {
    const { lang, t, href } = useI18n();
    const app = appOf(page.slug);
    const App = LIBRARY_APPS[app.family].apps.find((component) => component.appId === app.id);
    const [group] = groupApps([app]);
    const { library } = group.apps[0];
    const { row } = catalogEntryOf(libraryHref(app.family));
    const load = () => loadDemo(page.demo);
    return (
        <main id="content" style={{ padding: '40px var(--content-x) 96px' }}>
            <header className="package-head example-head" style={{ borderBottom: `1px solid ${tokens.border}` }}>
                <div className="package-trail" style={{ color: tokens.textMuted }}>
                    <a href={href('/examples/')} style={{ color: tokens.textDim }}>{t('Examples')}</a>
                    <span aria-hidden="true">/</span>
                    <a href={href(`/examples/#${group.id}`)} style={{ color: tokens.textDim }}>{t(group.label)}</a>
                </div>
                <div className="package-title">
                    <h1 style={{ color: tokens.text }}>{page.title}</h1>
                </div>
                <p className="package-lede" style={{ color: tokens.textDim }}>
                    {inline(page.lede, tokens)}
                    <span style={{ fontFamily: tokens.mono, fontSize: 12, color: tokens.textMuted, whiteSpace: 'nowrap' }}>
                        {` · ${t('first run downloads {size}', { size: megabytes(liveDemo(page.demo)?.bytes ?? 0, lang) })}`}
                    </span>
                </p>
                {row?.install ? <AddLine tokens={tokens} command={row.install} /> : null}
            </header>
            <div style={{ paddingTop: 28 }}>
                <App tokens={tokens} load={load} />
            </div>
            <section aria-labelledby="library-apps">
                <h2 id="library-apps" style={{ fontSize: 23, fontWeight: 600, letterSpacing: -0.4, margin: '52px 0 18px', color: tokens.text }}>
                    {t('{name} apps', { name: library })}
                </h2>
                <div className="examples-grid" style={{ '--rule': tokens.border, '--lit': tokens.accent, '--card': tokens.panel }}>
                    {libraryApps(app.family, library).map((entry) => <AppTile key={entry.id} tokens={tokens} app={entry} isCurrent={entry.id === app.id} />)}
                </div>
            </section>
        </main>
    );
}
