import { useEffect, useRef, useState } from 'react';
import { Chevron } from '../components/menu.jsx';
import { SideHeading, SideLink } from '../components/side.jsx';
import SideSwitch from '../components/SideSwitch.jsx';
import { useI18n } from '../i18n/context.jsx';

// The doc shell: gdal3.js's three-column layout - grouped sidebar, article, "on this page" - rebuilt on this site's
// tokens so the theme toggle keeps working, for the guide's, the reference's and the comparisons' pages. The
// sidebar opens with the switch between its section's parts (`switcher`), where a section has parts, and folds behind
// a button (`menu`) on a phone. The grid columns and every breakpoint live in styles.css, because an inline style cannot
// carry a media query.

// A heading counts as current once it is in the top band of the viewport.
const SPY_MARGIN = '-15% 0px -70% 0px';

export function useActiveHeading(headings) {
    const [active, setActive] = useState('');
    const ids = headings.map((heading) => heading.id).join(',');

    useEffect(() => {
        if (typeof IntersectionObserver === 'undefined' || !ids) return undefined;
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id);
                });
            },
            { rootMargin: SPY_MARGIN },
        );
        ids.split(',').forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, [ids]);

    return active;
}

// Which part's list a left column shows: its page's own (`current`), or another one picked in the switch to look at
// without leaving the page. Another part's list opens at its top; the page's own brings the page's link into view.
// Scrolls the column itself, never the window, so an anchor jump stays where it landed.
export function usePeek(current, ref) {
    const [shown, setShown] = useState(current);

    useEffect(() => {
        const side = ref.current;
        if (!side) return;
        if (shown !== current) {
            side.scrollTop = 0;
            return;
        }
        const link = side.querySelector('[aria-current="page"]');
        if (!link) return;
        const hidden = link.offsetTop < side.scrollTop || link.offsetTop + link.offsetHeight > side.scrollTop + side.clientHeight;
        if (hidden) side.scrollTop = link.offsetTop - side.clientHeight / 2;
    }, [shown]);

    return [shown, setShown];
}

function Toc({ tokens, headings, active }) {
    const { t } = useI18n();
    if (headings.length === 0) return null;
    return (
        <aside className="doc-toc" style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <SideHeading tokens={tokens}>{t('On this page')}</SideHeading>
            {headings.map((heading) => (
                <SideLink key={heading.id} tokens={tokens} href={`#${heading.id}`} label={heading.text} active={heading.id === active} current="location" />
            ))}
        </aside>
    );
}

// A `wide` page, of tables and code side by side, takes the rail's room.
export default function DocLayout({
    tokens, switcher, menu, side, peek, headings = [], wide = false, children,
}) {
    const [menuOpen, setMenuOpen] = useState(false);
    const active = useActiveHeading(headings);
    const sideRef = useRef(null);
    const [shown, setShown] = usePeek(switcher?.current, sideRef);

    return (
        <div className={wide ? 'doc-grid doc-grid-wide' : 'doc-grid'} style={{ padding: '32px var(--content-x) 80px' }}>
            {switcher && <SideSwitch tokens={tokens} {...switcher} placement="row" />}
            <button
                type="button"
                className="doc-menu-btn tap-target"
                onClick={() => setMenuOpen((current) => !current)}
                aria-expanded={menuOpen}
                aria-controls="doc-menu"
                aria-label={menu.label}
                style={{
                    display: 'none',
                    alignItems: 'center',
                    background: tokens.pillBg,
                    border: `1px solid ${tokens.borderStrong}`,
                    color: tokens.text,
                    borderRadius: 8,
                    padding: '8px 14px',
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: 'pointer',
                    marginBottom: 4,
                }}
            >
                {menu.text}
                <span style={{ display: 'inline-flex', marginInlineStart: 8, transition: 'transform 0.15s', transform: menuOpen ? 'rotate(180deg)' : 'none' }}>
                    <Chevron />
                </span>
            </button>

            <aside
                ref={sideRef}
                id="doc-menu"
                className="doc-side"
                data-open={menuOpen ? 'true' : 'false'}
                style={{ display: 'flex', flexDirection: 'column', gap: 2 }}
            >
                {switcher && <SideSwitch tokens={tokens} {...switcher} placement="side" selected={shown} onPick={peek ? setShown : undefined} />}
                {shown === switcher?.current ? side : peek(shown)}
            </aside>

            <main id="content" className="doc-main">
                {children}
            </main>

            <Toc tokens={tokens} headings={headings} active={active} />
        </div>
    );
}
