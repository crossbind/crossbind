import { useI18n } from '../i18n/context.jsx';
import { isLive } from '../live/runtime.js';
import { appHref, appOf } from './appList.js';
import AppTile from './AppTile.jsx';
import { LIBRARY_APPS } from './registry.jsx';

// The apps section of /extensions/<family>/: what the library's apps show, and a card for each that opens its page
// under /examples/. A library whose module was not built into the site shows no section. A card keeps the anchor its
// app had when it ran on this page, so a link to /extensions/<family>/#<app> still lands on it.

// The library's apps as the cards show them, in the order its page lists them.
export const libraryApps = (family, name) => LIBRARY_APPS[family].apps.map((App) => ({ ...appOf(App.appId), library: name, href: appHref(App.appId) }));

export default function LibraryApps({ tokens, family, name }) {
    const { t } = useI18n();
    const entry = LIBRARY_APPS[family];
    if (!entry || !isLive(entry.demo)) return null;
    return (
        <section id="apps" aria-label={t('{name} apps', { name })} style={{ paddingBottom: 8 }}>
            <h2
                style={{
                    fontSize: 23,
                    fontWeight: 600,
                    letterSpacing: -0.4,
                    margin: '46px 0 12px',
                    paddingTop: 18,
                    borderTop: `1px solid ${tokens.border}`,
                    color: tokens.text,
                }}
            >
                {t(entry.headline, entry.values)}
            </h2>
            <p style={{ fontSize: 14.5, lineHeight: 1.75, color: tokens.textDim, margin: '0 0 22px' }}>{t(entry.lede, entry.values)}</p>
            <div className="examples-grid" style={{ '--rule': tokens.border, '--lit': tokens.accent, '--card': tokens.panel }}>
                {libraryApps(family, name).map((app) => <AppTile key={app.id} id={app.id} tokens={tokens} app={app} />)}
            </div>
        </section>
    );
}
