import { useEffect, useRef } from 'react';

// What the navbar's link row and the menus share, so the Docs menu, the version menu and the tutorial's step menu
// cannot drift apart.

export const isUnder = (path, prefix) => path === prefix || path.startsWith(`${prefix}/`);

export const navLinkStyle = (tokens, active) => ({
    padding: '7px 14px',
    borderRadius: 8,
    fontSize: 14,
    color: active ? tokens.text : tokens.textDim,
    background: active ? tokens.pillBg : 'transparent',
    fontWeight: active ? 600 : 400,
});

export function Chevron() {
    return (
        <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            style={{ transition: 'transform 0.15s' }}
        >
            <path d="M6 9l6 6 6-6" />
        </svg>
    );
}

// Closes on Escape and once a click or focus lands outside the menu. Listening from mount rather
// than while open keeps a click right after opening from slipping in before the effect runs.
export function useMenu() {
    const root = useRef(null);

    useEffect(() => {
        const close = () => {
            if (root.current) root.current.open = false;
        };
        const onKey = (event) => {
            if (event.key !== 'Escape') return;
            // Focus inside the panel would drop to the page once it hides, so it goes back to the trigger.
            if (root.current?.contains(document.activeElement)) root.current.querySelector('summary')?.focus();
            close();
        };
        const onOutside = (event) => {
            if (!root.current?.contains(event.target)) close();
        };
        document.addEventListener('keydown', onKey);
        document.addEventListener('pointerdown', onOutside);
        document.addEventListener('focusin', onOutside);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.removeEventListener('pointerdown', onOutside);
            document.removeEventListener('focusin', onOutside);
        };
    }, []);

    return root;
}

// A mouse opens a floating menu by hovering it; a click, a tap and the keyboard still work the <details>. Under
// 1220px the menus open in place in the folded column, where opening on hover would shift the links around.
const HOVER_MENUS = '(hover: hover) and (pointer: fine) and (min-width: 1220px)';
const HOVER_CLOSE_MS = 150;

function useHoverOpen(root) {
    const closing = useRef(0);
    const pointer = useRef('');
    const hovers = (type) => type === 'mouse' && matchMedia(HOVER_MENUS).matches;
    const setOpen = (open) => {
        if (root.current) root.current.open = open;
    };

    return {
        onPointerEnter: (event) => {
            if (!hovers(event.pointerType)) return;
            clearTimeout(closing.current);
            setOpen(true);
        },
        // The delay carries the pointer across the gap between the trigger and the panel.
        onPointerLeave: (event) => {
            if (hovers(event.pointerType)) closing.current = setTimeout(() => setOpen(false), HOVER_CLOSE_MS);
        },
        trigger: {
            onPointerDown: (event) => {
                pointer.current = event.pointerType;
            },
            // Hovering has already opened it, so a mouse click on the trigger would only close it again. A click the
            // keyboard makes has no detail and still toggles.
            onClick: (event) => {
                if (event.detail > 0 && hovers(pointer.current)) event.preventDefault();
            },
        },
    };
}

const menuPanelStyle = (tokens) => ({
    position: 'absolute',
    top: 'calc(100% + 8px)',
    insetInlineStart: 0,
    minWidth: 180,
    padding: 6,
    borderRadius: 12,
    background: tokens.panelRaised,
    border: `1px solid ${tokens.borderStrong}`,
    boxShadow: tokens.isLight ? '0 12px 32px rgba(0,0,0,0.12)' : '0 16px 40px rgba(0,0,0,0.45)',
    zIndex: 6,
});

// A menu whose items carry a line under their label takes the width of its longest line, up to this.
const NOTED_PANEL = { width: 'max-content', maxWidth: 320 };

export const menuItemStyle = (tokens, current) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
    padding: '8px 10px',
    borderRadius: 8,
    fontSize: 13.5,
    color: current ? tokens.text : tokens.textDim,
    fontWeight: current ? 600 : 400,
    background: current ? tokens.pillBg : 'transparent',
});

// A <details> opens without JavaScript too, so the links stay one click away before the page hydrates and without it.
// Whether it is open lives on the element alone, so no state can fall behind a click. `children` take the place of
// the list of `items`, for a panel that is more than one list of links. An item's `note` is a line under its label of
// what it opens.
export function NavMenu({ tokens, label, active, items, className = '', style, summaryStyle, panelStyle, children }) {
    const root = useMenu();
    const { trigger, ...hover } = useHoverOpen(root);
    const isNoted = items?.some((item) => item.note);

    return (
        <details ref={root} {...hover} className={`nav-dropdown ${className}`.trim()} style={{ position: 'relative', ...style }}>
            <summary {...trigger} className="tap-target nav-link" style={{ ...navLinkStyle(tokens, active), gap: 6, cursor: 'pointer', listStyle: 'none', ...summaryStyle }}>
                {label}
                <Chevron />
            </summary>
            <div className="nav-dropdown-panel" style={{ ...menuPanelStyle(tokens), ...(isNoted ? NOTED_PANEL : null), ...panelStyle }}>
                {children ?? (
                    <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                        {items.map((item) => (
                            <li key={item.label}>
                                <a
                                    href={item.href}
                                    target={item.external ? '_blank' : undefined}
                                    rel={item.external ? 'noreferrer' : undefined}
                                    aria-current={item.current ? 'page' : undefined}
                                    className="tap-target menu-item"
                                    style={menuItemStyle(tokens, item.current)}
                                >
                                    {item.note ? (
                                        <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                            <span style={{ color: tokens.text, fontWeight: item.current ? undefined : 500 }}>{item.label}</span>
                                            <span style={{ fontSize: 12.5, fontWeight: 400, color: tokens.textMuted }}>{item.note}</span>
                                        </span>
                                    ) : item.label}
                                    {item.external && <span className="flips" style={{ fontFamily: tokens.mono, fontSize: 11, color: tokens.textMuted }}>↗</span>}
                                </a>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </details>
    );
}
