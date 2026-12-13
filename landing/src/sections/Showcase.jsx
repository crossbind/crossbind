import { LIBRARIES_URL, SHOWCASE, SHOWCASE_COUNT } from '../data.js';
import { useI18n } from '../i18n/context.jsx';

export default function Showcase({ tokens }) {
    const { t, href } = useI18n();

    return (
        <section id="catalog" style={{ padding: 'clamp(80px, 8.5vw, 120px) var(--content-x)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, marginBottom: 32, textAlign: 'center' }}>
                <h2 style={{ fontSize: 'clamp(36px, 9vw, 42px)', margin: 0, fontWeight: 600, letterSpacing: -1, color: tokens.text }}>
                    {t('{count} C and C++ libraries, prebuilt for every platform', { count: SHOWCASE_COUNT })}
                </h2>
                <a href={href(LIBRARIES_URL)} className="tap-target" style={{ color: tokens.accentText, fontSize: 14 }}>
                    {t('Library pages →')}
                </a>
            </div>

            <ul className="showcase-grid" style={{ '--rule': tokens.border, '--box': tokens.accent }}>
                {SHOWCASE.map((item) => (
                    <li key={item.name}>
                        <a href={href(item.href)} className="showcase-item">
                            <span style={{ fontSize: 15, fontWeight: 600, color: tokens.text }}>{item.name}</span>
                            <span className="showcase-desc" style={{ fontSize: 13.5, lineHeight: 1.5, color: tokens.textDim }}>{t(item.desc)}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
}
