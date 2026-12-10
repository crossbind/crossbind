import { useI18n } from '../i18n/context.jsx';

// A switch between the parts of one section of the site, each opening at its start: the docs' Guide, Reference and
// Tutorial (docs/books.js), and the extensions' four groups. A page draws it twice: stacked at the top of its left
// column (`side`), and a row above the page (`row`), which shows where that column folds away (styles.css).
export default function SideSwitch({
    tokens, label, items, current, placement,
}) {
    const { t, href } = useI18n();
    return (
        <nav aria-label={label} className={`side-switch side-switch-${placement}`}>
            {items.map((item) => {
                const isCurrent = item.id === current;
                return (
                    <a
                        key={item.id}
                        href={href(item.href)}
                        aria-current={isCurrent ? 'true' : undefined}
                        className="tap-target"
                        style={{
                            padding: '6px 10px',
                            borderRadius: 8,
                            fontSize: 13.5,
                            color: isCurrent ? tokens.text : tokens.textDim,
                            background: isCurrent ? tokens.pillBg : 'transparent',
                            fontWeight: isCurrent ? 600 : 400,
                        }}
                    >
                        {t(item.label)}
                    </a>
                );
            })}
        </nav>
    );
}
