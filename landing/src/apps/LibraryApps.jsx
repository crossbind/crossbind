import { useI18n } from '../i18n/context.jsx';
import { isLive, liveDemo, loadDemo } from '../live/runtime.js';
import { megabytes } from './AppCard.jsx';
import { LIBRARY_APPS } from './registry.jsx';

// The live section of /extensions/<family>/. Every app of one library shares a single WebAssembly
// module built from landing/demos/<demo>, so the first run on the page downloads it and every
// other app reuses it. A library whose module was not built into the site shows no section.

export default function LibraryApps({ tokens, family, name }) {
    const { lang, t } = useI18n();
    const entry = LIBRARY_APPS[family];
    if (!entry || !isLive(entry.demo)) return null;
    const demo = liveDemo(entry.demo);
    const load = () => loadDemo(entry.demo);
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
            <p style={{ fontSize: 14.5, lineHeight: 1.75, color: tokens.textDim, margin: '0 0 22px' }}>
                {`${t(entry.lede, entry.values)} ${t('The first run downloads {size} of WebAssembly once; every app on this page shares it, and nothing is uploaded.', { size: megabytes(demo.bytes ?? 0, lang) })}`}
            </p>
            <div style={{ display: 'grid', gap: 18 }}>
                {entry.apps.map((App, index) => <App key={App.appId} tokens={tokens} index={index} load={load} />)}
            </div>
        </section>
    );
}
