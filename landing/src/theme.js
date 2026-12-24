// Where the browser keeps the visitor's choice (useTheme.js); index.html's script reads it too.
export const THEME_KEY = 'crossbind.landing.theme';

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
        menuShadow: '0 12px 32px rgba(0,0,0,0.12)',
        pillBg: 'rgba(0,0,0,0.04)',
        pillBorder: 'rgba(0,0,0,0.08)',
        // A hovered menu link and a tab that is not the open one.
        shade: 'rgba(0,0,0,0.06)',
        // The hero's setup box, whose fill is codeBg.
        setupLine: '#d8dde0',
        setupButton: '#eef1f3',
        setupHover: '#e4e9ed',
        // The desktop the drawn apps stand on, and their windows' shadow.
        wallpaper: '#e6e6eb',
        windowShadow: '0 14px 34px rgba(15,18,25,0.2), 0 0 0 0.5px rgba(0,0,0,0.12)',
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
        glow: `${P.a}22`,
        // A comparison's column or row that is ours.
        tint: `${P.a}22`,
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
        menuShadow: '0 16px 40px rgba(0,0,0,0.45)',
        pillBg: 'rgba(255,255,255,0.04)',
        pillBorder: 'rgba(255,255,255,0.07)',
        shade: 'rgba(255,255,255,0.08)',
        setupLine: '#49505e',
        setupButton: '#373e4b',
        setupHover: '#434b58',
        wallpaper: '#1a1d23',
        windowShadow: '0 14px 34px rgba(0,0,0,0.55)',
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
        glow: `${P.a}33`,
        tint: `${P.a}14`,
    };
}

// A theme's own values, for what takes no custom property: a canvas and the browser's bar.
export const paletteOf = (isLight) => (isLight ? lightTokens() : darkTokens());

const propertyOf = (token) => `--theme-${token.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`;
const declarationsOf = (palette) => Object.entries(palette).map(([token, value]) => `${propertyOf(token)}:${value};`).join('');

// Both palettes as custom properties, which vite.config.js writes in every page's head. A page is prerendered once for
// both themes, so its markup names the properties and <html data-theme> picks their values before the first paint.
export const themeStyles = () =>
    `:root{color-scheme:light;${declarationsOf(lightTokens())}}:root[data-theme='dark']{color-scheme:dark;${declarationsOf(darkTokens())}}`;

const COLORS = Object.freeze(Object.fromEntries(Object.keys(lightTokens()).map((token) => [token, `var(${propertyOf(token)})`])));

// `isLight` is for what CSS cannot reach: a canvas, and a label's words. A prerendered page always has it true, so a
// style or a picture chosen by it changes under a dark visitor's eyes.
export function resolveTokens(theme, lang) {
    const faces = SCRIPT_FACES[lang];
    return {
        ...COLORS,
        isLight: theme === 'light',
        sans: faces ? `${SANS_FACES}, ${faces}, sans-serif` : SANS,
        mono: faces ? `${MONO_FACES}, ${faces}, monospace` : MONO,
    };
}
