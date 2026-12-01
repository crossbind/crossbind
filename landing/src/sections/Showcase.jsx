import { LIBRARIES_URL, SHOWCASE, SHOWCASE_COUNT } from '../data.js';
import { useI18n } from '../i18n/context.jsx';

export default function Showcase({ tokens }) {
    const { t, href } = useI18n();

    return (
        <section style={{ padding: '40px var(--content-x) 80px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px 16px', marginBottom: 24 }}>
                <h2 style={{ fontSize: 36, margin: 0, fontWeight: 600, letterSpacing: -1, color: tokens.text }}>
                    {t('Drop in prebuilt C and C++ libraries.')}
                </h2>
                <a href={href(LIBRARIES_URL)} className="tap-target" style={{ color: tokens.accentText, fontSize: 14 }}>
                    {t('All {count} libraries →', { count: SHOWCASE_COUNT })}
                </a>
            </div>

            <ul className="showcase-grid" style={{ '--rule': tokens.border, '--box': tokens.accent }}>
                {SHOWCASE.map((item) => (
                    <li key={item.name}>
                        <a href={href(item.href)} className="showcase-item">
                            <span style={{ fontSize: 15, fontWeight: 600, color: tokens.text }}>{item.name}</span>
                            <span style={{ fontSize: 13.5, lineHeight: 1.5, color: tokens.textDim }}>{t(item.desc)}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
}
