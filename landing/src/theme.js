import { useCallback, useEffect, useState } from 'react';

const THEME_KEY = 'crossbind.landing.theme';

// The brand palette. Light mode darkens the three tones so they stay readable on white.
const P = { a: '#7afa96', b: '#5ba3e3', c: '#a78bfa' };
const LIGHT_ACCENT = '#166534';
const LIGHT_BLUE = '#1e6bb8';
const LIGHT_VIOLET = '#6d28d9';

// "Geist Sans" is the family name @fontsource ships; Google Fonts called the same face "Geist". Arabic's letters come
// from Readex Pro, whose face (fonts.css) holds them alone, so it follows Geist on every page.
const SANS_FACES = '"Geist Sans", "Geist", "Readex Pro Variable", -apple-system, BlinkMacSystemFont';
const MONO_FACES = '"Geist Mono", "Readex Pro Variable", ui-monospace';
const SANS = `${SANS_FACES}, sans-serif`;
const MONO = `${MONO_FACES}, monospace`;
// Geist has Latin letters alone, so a page in another script names the system's fonts for it before the generic
// family: Apple's, Windows' and Noto's (Linux, Android). A Chinese, Japanese or Korean font is megabytes to download.
// Japanese takes Noto Sans JP, which Windows 10 and 11 carry since 2025, before Meiryo, and leaves out Yu Gothic, which
// Windows draws in its thin Regular face at weight 400, and every Chinese font, which would draw kanji in its forms.
const SCRIPT_FACES = Object.freeze({
    ja: '"Hiragino Sans", "Noto Sans JP", "Noto Sans CJK JP", Meiryo',
    'zh-CN': '"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC"',
    'zh-TW': '"PingFang TC", "Microsoft JhengHei", "Noto Sans CJK TC"',
    ko: '"Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", "Noto Sans CJK KR"',
});

function lightTokens() {
    return {
        bg: '#ffffff',
        panel: '#ffffff',
        panelAlt: '#f6f8fa',
        border: 'rgba(0,0,0,0.08)',
        borderStrong: 'rgba(0,0,0,0.13)',
        text: '#0a0a0a',
        textDim: '#525560',
        // Muted tones are measured against the darkest surface they sit on (panelAlt /
        // codeSurface) so every use clears WCAG AA 4.5:1, not just the ones on white.
        textMuted: '#6a6d76',
        // Accent darkens in light mode so `color: tokens.accent` stays readable on white.
        accent: LIGHT_ACCENT,
        accentText: LIGHT_ACCENT,
        accentDisplay: LIGHT_ACCENT,
        blue: LIGHT_BLUE,
        violet: LIGHT_VIOLET,
        buttonBg: '#0a0a0a',
        buttonText: '#fff',
        // Overlay surfaces sit above the page, so they get their own elevation set.
        panelRaised: '#ffffff',
        borderRaised: 'rgba(0,0,0,0.13)',
        raisedShadow: '0 24px 60px rgba(15,18,25,0.18)',
        pillBg: 'rgba(0,0,0,0.04)',
        pillBorder: 'rgba(0,0,0,0.08)',
        // Syntax colours are fixed like a real editor; only the number colour tracks the brand.
        codeBg: '#f6f8fa',
        codeSurface: '#eff2f5',
        // The home page's every second section, and a code window on it, which would vanish into its own shade.
        band: '#f6f8fa',
        codeBgOnBand: '#ffffff',
        codeText: '#1a1a1a',
        codeMuted: '#636c76',
        warn: '#9a3412',
        codeKey: '#7c3aed',
        codeStr: '#b8501e',
        codeAccent: LIGHT_ACCENT,
        isLight: true,
        glow: `${P.a}22`,
        sans: SANS,
        mono: MONO,
    };
}

function darkTokens() {
    return {
        bg: '#22262e',
        panel: '#282c35',
        panelAlt: '#252932',
        border: 'rgba(255,255,255,0.07)',
        borderStrong: 'rgba(255,255,255,0.13)',
        text: '#e7ebf3',
        // Measured against the lightest surface they sit on (a pill inside panelRaised), so every use clears 4.5:1.
        textDim: '#b9c0cc',
        textMuted: '#a3abbc',
        accent: P.a,
        accentText: P.a,
        // At headline size the link-bright accent reads as neon on the dark canvas; one step down.
        accentDisplay: '#4ade80',
        blue: P.b,
        violet: P.c,
        buttonBg: '#e7ebf3',
        buttonText: '#0d1117',
        // `panel` only clears the page by 1.08:1, which reads as a flat block once dimmed by a backdrop.
        panelRaised: '#30343f',
        borderRaised: 'rgba(255,255,255,0.18)',
        raisedShadow: '0 28px 70px rgba(0,0,0,0.6)',
        pillBg: 'rgba(255,255,255,0.04)',
        pillBorder: 'rgba(255,255,255,0.07)',
        codeBg: '#282a36',
        band: '#1b1e25',
        codeBgOnBand: '#282a36',
        codeSurface: 'rgba(255,255,255,0.03)',
        codeText: '#e7ebf3',
        codeMuted: '#9aa3b5',
        warn: '#f4b893',
        codeAccent: P.a,
        codeKey: P.c,
        codeStr: '#f4b893',
        isLight: false,
        glow: `${P.a}33`,
        sans: SANS,
        mono: MONO,
    };
}

export function resolveTokens(theme, lang) {
    const tokens = theme === 'light' ? lightTokens() : darkTokens();
    const faces = SCRIPT_FACES[lang];
    return faces ? { ...tokens, sans: `${SANS_FACES}, ${faces}, sans-serif`, mono: `${MONO_FACES}, ${faces}, monospace` } : tokens;
}

function readStoredTheme() {
    try {
        const stored = localStorage.getItem(THEME_KEY);
        return stored === 'light' || stored === 'dark' ? stored : null;
    } catch {
        return null;
    }
}

export function useTheme(fallback = 'light') {
    // Hydration has to start on the theme the prerender baked in. Preact's hydrate() does not
    // write props onto existing DOM, so if the first client render already used the stored
    // theme, vdom and DOM would disagree with no diff left to reconcile them and the page
    // would stay in the prerendered theme. Applying the stored value on the next render
    // produces a real diff instead; the inline script in index.html paints the canvas first,
    // so the swap does not read as a flash.
    const [theme, setTheme] = useState(fallback);

    useEffect(() => {
        setTheme(readStoredTheme() ?? fallback);
    }, []);

    useEffect(() => {
        // The canvas comes from <html>; styling only <body> leaves the stylesheet's light default behind.
        const { bg } = resolveTokens(theme);
        document.documentElement.style.background = bg;
        document.documentElement.style.colorScheme = theme;
        document.body.style.background = bg;
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bg);
    }, [theme]);

    // Only an explicit toggle is stored; a visitor who never touched it gets the light theme.
    const toggleTheme = useCallback(() => {
        const next = theme === 'light' ? 'dark' : 'light';
        try {
            localStorage.setItem(THEME_KEY, next);
        } catch {
            // Private-mode browsers reject writes; the in-memory theme still works.
        }
        setTheme(next);
    }, [theme]);

    return [theme, toggleTheme];
}
