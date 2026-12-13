import { useEffect, useState } from 'react';
import { useI18n } from '../i18n/context.jsx';
import { Chevron, useMenu } from './menu.jsx';

// Read the localized headings once, including the catalog's current library count.
// Only the outer sections belong in the list, not the code windows inside them.
function useHomeSections() {
    const [headings, setHeadings] = useState([]);
    const [active, setActive] = useState(0);

    useEffect(() => {
        const sections = [...document.querySelectorAll('.home-bands > section[id]')];
        setHeadings(sections.map((section) => ({
            id: section.id,
            label: section.querySelector('h1, h2').textContent,
        })));
        const update = () => {
            // Stay below both sticky rows in landscape and within short bands on tall screens.
            const line = Math.min(400, Math.max(180, window.innerHeight * 0.4));
            const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
            const index = sections.findLastIndex((section) => section.getBoundingClientRect().top <= line);
            setActive(atEnd ? sections.length - 1 : Math.max(0, index));
        };
        const observer = new ResizeObserver(update);
        sections.forEach((section) => observer.observe(section));
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        update();
        return () => {
            observer.disconnect();
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, []);

    return { headings, active };
}

function EndLink({ end, label }) {
    return (
        <a className="home-end" href={end ? '#footer' : '#root'} aria-label={label}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 2h10M8 14V5m-4 4 4-4 4 4" transform={end ? 'rotate(180 8 8)' : undefined} />
            </svg>
            <span>{label}</span>
        </a>
    );
}

export default function HomeNav({ tokens }) {
    const { t } = useI18n();
    const { headings, active } = useHomeSections();
    const menu = useMenu();
    if (!active || !headings.length) return null;

    const links = headings.map(({ id, label }, index) => (
        <a key={id} href={`#${id}`} aria-label={label} aria-current={index === active ? 'location' : undefined}>
            <span>{label}</span>
        </a>
    ));

    return (
        <nav
            className="home-nav"
            aria-label={t('On this page')}
            style={{
                '--ink': tokens.text, '--muted': tokens.textMuted, '--accent': tokens.accentText,
                '--surface': tokens.bg, '--line': tokens.borderStrong,
            }}
        >
            <EndLink label={t('Back to top')} />
            <div className="home-dots">{links}</div>
            <details ref={menu} className="home-picker nav-dropdown">
                <summary>
                    <span className="ltr" style={{ fontFamily: tokens.mono }}>{active + 1}/{headings.length}</span>
                    <strong>{headings[active].label}</strong>
                    <Chevron />
                </summary>
                <div onClick={() => { menu.current.open = false; }}>{links}</div>
            </details>
            <EndLink end label={t('Go to bottom')} />
        </nav>
    );
}
