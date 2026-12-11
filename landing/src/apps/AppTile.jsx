import { useI18n } from '../i18n/context.jsx';
import { PREVIEW_HEIGHT, PREVIEW_WIDTH, previewOf } from './appList.js';

// A library app as a card that opens its page: the picture of what it shows (scripts/site/capture-app-previews.mjs),
// its title and its library. The picture matches the theme; a site built without the captured pictures leaves the frame
// empty rather than showing a broken image. `id` keeps the anchor a library page gave the app when it ran there.
export default function AppTile({ tokens, app, id, isCurrent = false }) {
    const { t, href } = useI18n();
    return (
        <a id={id} href={href(app.href)} className="example-card" aria-current={isCurrent ? 'page' : undefined}>
            <span className="example-card-picture" style={{ background: tokens.codeBg }}>
                <img
                    src={previewOf(app.id, tokens.isLight ? 'light' : 'dark')}
                    alt=""
                    width={PREVIEW_WIDTH}
                    height={PREVIEW_HEIGHT}
                    loading="lazy"
                    decoding="async"
                    onError={(event) => {
                        event.currentTarget.style.visibility = 'hidden';
                    }}
                />
            </span>
            <span style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: '16px 18px 18px' }}>
                <span style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.4, letterSpacing: '-0.01em', color: tokens.text }}>{t(app.title)}</span>
                <span style={{ fontFamily: tokens.mono, fontSize: 12, color: tokens.textMuted }}>{app.library}</span>
            </span>
        </a>
    );
}
