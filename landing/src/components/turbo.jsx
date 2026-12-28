import Tabs from './Tabs.jsx';
import { highlight } from '../../../tooling/learn/src/highlight.jsx';

// Borland's Turbo C++ look, shared by the hero's code window, the tutorial's and the playground's Turbo skin. The CGA palette, its blue
// a shade deeper than #0000aa so it doesn't outshout the headline on the white page. A DOS screen looks the same in
// both themes.
export const TURBO = Object.freeze({
    blue: '#00009a',
    gray: '#aaaaaa',
    green: '#00aa00',
    white: '#ffffff',
    yellow: '#ffff55',
    cyan: '#55ffff',
    lime: '#55ff55',
    black: '#000000',
    red: '#aa0000',
    lightRed: '#ff5555',
});

// Its editor's colours: reserved words white, literals cyan, comments gray, everything else yellow.
export const TURBO_SYNTAX = Object.freeze({ codeKey: TURBO.white, codeStr: TURBO.cyan, codeAccent: TURBO.cyan, codeMuted: TURBO.gray });

// The site theme's tokens as the playground's Turbo look sets them: the parts both looks share read these where the
// modern look reads the theme's, which a DOS screen ignores.
export function turboTokens(tokens) {
    return {
        ...tokens,
        ...TURBO_SYNTAX,
        sans: tokens.mono,
        text: TURBO.white,
        textDim: TURBO.white,
        textMuted: TURBO.gray,
        panel: TURBO.blue,
        panelAlt: TURBO.blue,
        codeBg: TURBO.blue,
        codeSurface: TURBO.blue,
        codeText: TURBO.yellow,
        border: TURBO.white,
        borderStrong: TURBO.white,
        pillBg: 'transparent',
        rowActiveBg: TURBO.cyan,
        rowActiveText: TURBO.black,
        rowRadius: 0,
        rowPadding: '0 8px',
        inputBg: TURBO.cyan,
        inputText: TURBO.black,
        accent: TURBO.cyan,
        accentText: TURBO.cyan,
        warn: TURBO.lightRed,
    };
}

// The Output window's text: a DOS screen's light gray, its errors in light red.
export const turboOutputTokens = (tokens) => ({ ...turboTokens(tokens), codeText: TURBO.gray, codeMuted: TURBO.gray });

// The brightest red that reads on the menu's gray, at 4.5:1; Turbo's own #aa0000 gives 3.3:1.
const MENU_RED = '#850000';

// Turbo C++'s menu bar with a window's files as its entries: ≡ is only drawn, the open file is green, and what follows
// the tabs sits after them. styles.css lights a hovered entry.
export function TurboMenu({
    tokens, label, tabs, panelId, active, onSelect, children,
}) {
    return (
        <div className="turbo-menu" style={{ display: 'flex', alignItems: 'flex-start', padding: '0 4px', background: TURBO.gray, color: TURBO.black, '--hover': TURBO.white }}>
            {/* Sized like a tab, so it stays on the first row when the menu wraps on a phone. */}
            <span aria-hidden="true" className="tap-target" style={{ padding: '0 8px' }}>≡</span>
            <Tabs
                tokens={tokens}
                label={label}
                tabs={tabs}
                panelId={panelId}
                active={active}
                onSelect={onSelect}
                style={{ flexWrap: 'wrap', gap: 0, marginBottom: 0 }}
                tabStyle={(selected) => ({
                    // Unset unless selected: .turbo-menu in styles.css owns it, so a hover can light it.
                    background: selected ? TURBO.green : undefined,
                    border: 'none',
                    borderRadius: 0,
                    color: TURBO.black,
                    padding: '0 8px',
                    fontSize: 13,
                })}
            />
            {children}
        </div>
    );
}

// The bar's link out, at its end. A phone shows `short` in place of `label`, as the whole label would wrap the
// menu; each language words both, and `label` names the link at every width.
export function TurboMenuLink({
    label, short, style, ...link
}) {
    return (
        <a className="tap-target" aria-label={label} style={{ marginInlineStart: 'auto', padding: '0 8px', color: MENU_RED, fontWeight: 700, textDecoration: 'none', ...style }} {...link}>
            <span className="turbo-link-label">{label}</span>
            <span className="turbo-link-short" aria-hidden="true">{short}</span>
        </a>
    );
}

// Each part of a window's title sits on its double top border, its background breaking the line.
export function TitlePart({ background = TURBO.blue, color = TURBO.white, style, children }) {
    return (
        <span aria-hidden="true" style={{ position: 'absolute', top: -11.5, padding: '0 4px', background, color, whiteSpace: 'pre', ...style }}>
            {children}
        </span>
    );
}

// A window's top border carries the close box at its start, the title in the middle and the number at its end, each
// part's background breaking the line. The title's column takes what the other two leave: the title stays in the middle
// while the number leaves it room, and moves towards the close box where a long one (a run's time in a phone's
// window, in any language) would cover it.
const FRAME_LINE = {
    position: 'absolute', top: -11.5, left: 8, right: 8, display: 'grid', gridTemplateColumns: '1fr auto 1fr', pointerEvents: 'none',
};

// A window: a double frame with the close box before its title, the title in the middle and its number at the
// end. `label` names it for screen readers, since the title on the frame is drawn for the eye.
export function TurboWindow({
    title, number, label, background = TURBO.blue, frame = TURBO.white, closeBox = TURBO.lime, className, style, children, ...rest
}) {
    const part = {
        padding: '0 4px', background, color: frame, whiteSpace: 'pre',
    };
    return (
        <section aria-label={label ?? title} className={className} style={{ position: 'relative', border: `3px double ${frame}`, background, ...style }} {...rest}>
            <span aria-hidden="true" style={FRAME_LINE}>
                <span style={{ ...part, gridColumn: 1, justifySelf: 'start' }}>[<span style={{ color: closeBox }}>■</span>]</span>
                {title && <span className="turbo-window-title" style={{ ...part, gridColumn: 2 }}>{title}</span>}
                {number && <span style={{ ...part, gridColumn: 3, justifySelf: 'end' }}>{number}</span>}
            </span>
            {children}
        </section>
    );
}

// A line too long for its window wraps under its own indent plus four, as an editor's soft wrap does, so the code
// never scrolls sideways. The line's div inherits the negative indent, which puts its first row back at the edge.
export function WrappedCode({ code, syntax }) {
    return code.split('\n').map((line, index) => {
        const hang = `${line.length - line.trimStart().length + 4}ch`;
        return (
            <div key={`${index}-${line}`} className="ltr" style={{ paddingInlineStart: hang, textIndent: `-${hang}`, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                {highlight(line, syntax)}
            </div>
        );
    });
}
