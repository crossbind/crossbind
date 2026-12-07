import { useI18n } from '../i18n/context.jsx';
import { directionOf, msg } from '../i18n/index.js';
import { CATEGORY_LABELS, PORTS } from '../ports/catalog.js';
import { systemWordsOf } from './systemWords.js';

// A device's frame keeps its sides in every language; the app inside it runs the reader's way, as it would in the
// language it is written in.
const appDirection = (lang) => directionOf(lang) ?? 'ltr';

// The app the home page's sections build from the SQLite demo's page: its library catalog by category, the same rows
// the demo's default query returns, in its order (most libraries first, then by name).
export const CATALOG_ROWS = Object.freeze(
    [...PORTS.reduce((groups, port) => {
        const category = CATEGORY_LABELS[port.category] ?? port.category;
        return new Map(groups).set(category, [...(groups.get(category) ?? []), port.name]);
    }, new Map())]
        .map(([category, names]) => ({ category, names }))
        .sort((a, b) => b.names.length - a.names.length || (a.category < b.category ? -1 : 1)),
);

export const APP_HEIGHT = 400;

// What the app says, in the reader's language, as an app's user reads it: the code that writes a label holds it too.
export const APP_TEXT = Object.freeze({ heading: msg('Library catalog'), open: msg('Open…') });

const PHONE_BEZEL = '#1c1c1e';
const SYSTEM_BLUE = '#0a7aff';

const wallpaper = (tokens) => (tokens.isLight ? '#e6e6eb' : '#1a1d23');

const cell = {
    padding: '6px 10px', textAlign: 'start', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
};

// The headings the page and the app give the query's columns, in the reader's language; a category is the site's own
// label for it, translated with it.
export const CATALOG_COLUMNS = Object.freeze({ category: msg('category'), libraries: msg('libraries'), names: msg('names') });

export function CatalogTable({ tokens }) {
    const { t } = useI18n();
    const columns = Object.values(CATALOG_COLUMNS).map((column) => t(column));
    const rule = { borderBottom: `1px solid ${tokens.border}` };
    return (
        <table style={{
            width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed', fontSize: 12.5, color: tokens.text,
        }}
        >
            <colgroup>
                <col style={{ width: '30%' }} />
                <col style={{ width: '22%' }} />
                <col />
            </colgroup>
            <thead>
                <tr>
                    {columns.map((column) => (
                        <th key={column} style={{ ...cell, ...rule, fontWeight: 500, color: tokens.textMuted }}>{column}</th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {CATALOG_ROWS.map(({ category, names }) => (
                    <tr key={category}>
                        <td style={{ ...cell, ...rule }}>{t(category)}</td>
                        <td style={{ ...cell, ...rule }}>{names.length}</td>
                        <td style={{ ...cell, ...rule }}>{names.join(', ')}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

// A macOS window's close, minimize and zoom buttons, in the system's own colours.
const WINDOW_BUTTONS = Object.freeze([['#ff5f57', '#e0443e'], ['#febc2e', '#d89e24'], ['#28c840', '#1aab29']]);

function WindowButtons() {
    return WINDOW_BUTTONS.map(([fill, edge]) => (
        <span
            key={fill}
            style={{
                width: 12, height: 12, flex: 'none', borderRadius: '50%', background: fill, boxShadow: `inset 0 0 0 0.5px ${edge}`, display: 'inline-block',
            }}
        />
    ));
}

const windowShadow = (tokens) => (tokens.isLight ? '0 14px 34px rgba(15,18,25,0.2), 0 0 0 0.5px rgba(0,0,0,0.12)' : '0 14px 34px rgba(0,0,0,0.55)');

// The status glyphs of a menu bar or a phone's status bar, drawn in the text's colour.
function WifiGlyph({ size = 14 }) {
    return (
        <svg aria-hidden="true" width={size} height={size * 0.75} viewBox="0 0 16 12" style={{ display: 'block' }}>
            <path d="M8 11.5 1 4.4a10 10 0 0 1 14 0Z" fill="currentColor" />
        </svg>
    );
}

function BatteryGlyph({ width = 22 }) {
    return (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
            <span style={{
                width, height: width * 0.48, boxSizing: 'border-box', border: '1.2px solid currentColor', borderRadius: 3, padding: 1.2, opacity: 0.9,
            }}
            >
                <span style={{
                    display: 'block', width: '78%', height: '100%', borderRadius: 1.5, background: 'currentColor',
                }}
                />
            </span>
            <span style={{
                width: 1.5, height: width * 0.18, borderRadius: 1, background: 'currentColor', opacity: 0.6,
            }}
            />
        </span>
    );
}

function SignalGlyph() {
    return (
        <span style={{ display: 'inline-flex', alignItems: 'flex-end', gap: 1.5, height: 9 }}>
            {[3.5, 5, 7, 9].map((height) => <span key={height} style={{ width: 2.5, height, borderRadius: 1, background: 'currentColor' }} />)}
        </span>
    );
}

// A slice of a desktop: the system's menu bar, naming the app and, with `menu`, its File menu open on Open…, over the
// app's window. `overlay` goes on top, as a dialog the app shows.
export function DesktopSlice({
    tokens, appName, menu = false, heading, overlay, children,
}) {
    const { lang, t } = useI18n();
    const words = systemWordsOf(lang);
    return (
        <div
            aria-hidden="true"
            className="ltr"
            style={{
                position: 'relative', height: APP_HEIGHT, border: `1px solid ${tokens.borderStrong}`, borderRadius: 10, overflow: 'hidden', background: wallpaper(tokens), fontFamily: tokens.sans,
            }}
        >
            <div style={{
                height: 28, display: 'flex', alignItems: 'center', gap: 6, padding: '0 10px', background: tokens.panel, borderBottom: `1px solid ${tokens.border}`, fontSize: 13, color: tokens.text,
            }}
            >
                <span style={{ fontWeight: 600, padding: '2px 8px' }}>{appName}</span>
                {menu && <span style={{ padding: '2px 8px', borderRadius: 5, background: tokens.borderStrong }}>{words.fileMenu}</span>}
                <span style={{
                    marginInlineStart: 'auto', display: 'inline-flex', alignItems: 'center', gap: 14, paddingInlineEnd: 4, fontSize: 12.5,
                }}
                >
                    <WifiGlyph />
                    <BatteryGlyph />
                    <span>{words.menuBarClock}</span>
                </span>
            </div>
            <div style={{
                position: 'absolute', insetInline: 28, top: 62, background: tokens.panel, border: `1px solid ${tokens.borderStrong}`, borderRadius: 10, overflow: 'hidden', boxShadow: windowShadow(tokens),
            }}
            >
                <div style={{
                    height: 32, display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px', background: tokens.panelAlt, borderBottom: `1px solid ${tokens.border}`,
                }}
                >
                    <WindowButtons />
                    <span style={{
                        flex: 1, textAlign: 'center', fontSize: 12.5, color: tokens.textDim, marginInlineEnd: 52,
                    }}
                    >
                        {appName}
                    </span>
                </div>
                <div dir={appDirection(lang)} style={{ padding: '14px 14px 10px' }}>
                    <div style={{
                        fontSize: 14.5, fontWeight: 600, color: tokens.text, margin: 0, marginBlockEnd: 6, marginInlineStart: 10,
                    }}
                    >
                        {heading}
                    </div>
                    {children}
                </div>
            </div>
            {menu && (
                <div
                    dir={appDirection(lang)}
                    style={{
                        position: 'absolute', left: 84, top: 31, width: 210, background: tokens.panel, border: `1px solid ${tokens.borderStrong}`, borderRadius: 7, padding: 5, boxShadow: windowShadow(tokens), fontSize: 13,
                    }}
                >
                    <div style={{
                        display: 'flex', justifyContent: 'space-between', padding: '5px 10px', borderRadius: 4, background: SYSTEM_BLUE, color: '#ffffff',
                    }}
                    >
                        <span>{t(APP_TEXT.open)}</span>
                        <span>⌘O</span>
                    </div>
                </div>
            )}
            {overlay}
        </div>
    );
}

// The system's own confirm dialog, which a page's confirm() shows in an app, titled with the app's name.
export function ConfirmDialog({ tokens, appName, message }) {
    const { lang } = useI18n();
    const words = systemWordsOf(lang);
    return (
        <div
            dir={appDirection(lang)}
            style={{
                position: 'absolute', left: '50%', top: 150, transform: 'translateX(-50%)', width: 300, maxWidth: 'calc(100% - 40px)', boxSizing: 'border-box', background: tokens.panel, border: `1px solid ${tokens.borderStrong}`, borderRadius: 10, padding: '18px 18px 14px', boxShadow: windowShadow(tokens), fontSize: 13.5, color: tokens.text,
            }}
        >
            <div style={{ fontWeight: 600, marginBottom: 4 }}>{appName}</div>
            <div style={{ color: tokens.textDim, marginBottom: 16 }}>{message}</div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                <span style={{ padding: '5px 14px', border: `1px solid ${tokens.borderStrong}`, borderRadius: 6 }}>{words.cancel}</span>
                <span style={{
                    padding: '5px 18px', borderRadius: 6, background: SYSTEM_BLUE, color: '#ffffff',
                }}
                >
                    {words.ok}
                </span>
            </div>
        </div>
    );
}

// Rows of a phone's list: a label and a muted value at its end, which takes the line under the label where both do not
// fit on one, as a long license expression does beside a long name.
export function PhoneRows({ tokens, rows }) {
    return rows.map(([label, value]) => (
        <div
            key={label}
            style={{
                display: 'flex', flexWrap: 'wrap', columnGap: 8, rowGap: 2, padding: '8px 0', borderBottom: `1px solid ${tokens.border}`, fontSize: 12.5, color: tokens.text,
            }}
        >
            <span style={{ minWidth: 0, overflowWrap: 'anywhere' }}>{label}</span>
            <span style={{ marginInlineStart: 'auto', whiteSpace: 'nowrap', color: tokens.textMuted }}>{value}</span>
        </div>
    ));
}

// The catalog on a phone: each category, in the reader's language as the desktop's table shows it, and its count.
const catalogPhoneRows = (t) => CATALOG_ROWS.map(({ category, names }) => [t(category), names.length]);

// A page on a phone, which has no menu bar: with `button`, the page's own Open… does what File › Open… does.
export function PhoneMock({
    tokens, heading, button = false, children,
}) {
    const { lang, t } = useI18n();
    return (
        <div
            aria-hidden="true"
            className="ltr phone-mock"
            style={{
                position: 'relative', width: 190, height: APP_HEIGHT, boxSizing: 'border-box', flex: 'none', overflow: 'hidden', border: `5px solid ${PHONE_BEZEL}`, borderRadius: 34, background: tokens.panel, padding: '8px 10px 18px', fontFamily: tokens.sans, boxShadow: windowShadow(tokens),
            }}
        >
            <div style={{
                display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', margin: '0 2px 14px', fontSize: 11.5, fontWeight: 600, color: tokens.text,
            }}
            >
                <span style={{ paddingInlineStart: 8 }}>{systemWordsOf(lang).phoneClock}</span>
                <span style={{
                    width: 44, height: 15, borderRadius: 8, background: PHONE_BEZEL,
                }}
                />
                <span style={{
                    justifySelf: 'end', display: 'inline-flex', alignItems: 'center', gap: 2.5,
                }}
                >
                    <SignalGlyph />
                    <WifiGlyph size={11} />
                    <BatteryGlyph width={16} />
                </span>
            </div>
            <div style={{
                position: 'absolute', bottom: 6, left: '50%', transform: 'translateX(-50%)', width: 62, height: 4, borderRadius: 2, background: tokens.text, opacity: 0.85,
            }}
            />
            <div dir={appDirection(lang)} style={{ padding: '0 6px' }}>
                <div style={{
                    fontSize: 16, fontWeight: 600, color: tokens.text, marginBottom: 10,
                }}
                >
                    {heading}
                </div>
                {button && (
                    <div style={{
                        display: 'inline-block', padding: '5px 14px', border: `1px solid ${tokens.text}`, borderRadius: 16, fontSize: 12.5, color: tokens.text, marginBottom: 10,
                    }}
                    >
                        {t(APP_TEXT.open)}
                    </div>
                )}
                {children ?? <PhoneRows tokens={tokens} rows={catalogPhoneRows(t)} />}
            </div>
        </div>
    );
}

// A browser's window on a page the dev server serves: its address bar over the page, which scrolls inside the window.
// A page with controls of its own is not decorative, so a screen reader reaches them.
export function BrowserMock({
    tokens, address, height = 260, isDecorative = true, children,
}) {
    return (
        <div
            aria-hidden={isDecorative ? 'true' : undefined}
            className="ltr"
            style={{
                height, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', border: `1px solid ${tokens.borderStrong}`, borderRadius: 10, overflow: 'hidden', background: tokens.panel, fontFamily: tokens.sans,
            }}
        >
            <div style={{
                height: 40, flex: 'none', display: 'flex', alignItems: 'center', gap: 7, padding: '0 12px', background: tokens.panelAlt, borderBottom: `1px solid ${tokens.border}`,
            }}
            >
                <WindowButtons />
                <span style={{
                    marginInlineStart: 14, flex: '0 1 360px', padding: '4px 12px', borderRadius: 6, background: tokens.panel, border: `1px solid ${tokens.border}`, fontSize: 12.5, color: tokens.textDim,
                }}
                >
                    {address}
                </span>
            </div>
            <div style={{
                flex: 1, minHeight: 0, overflowY: 'auto', padding: '28px 32px', color: tokens.text,
            }}
            >
                {children}
            </div>
        </div>
    );
}

// What a prompt's result shows: a wide part that takes the row and a narrow one beside it, below it on a phone. With
// shouldHideWideOnPhone a phone shows the narrow part alone, where the wide one is too small to read.
export function ResultRow({ wide, narrow, shouldHideWideOnPhone = false }) {
    return (
        <div className={shouldHideWideOnPhone ? 'prompt-result is-phone-only' : 'prompt-result'}>
            <div style={{ flex: '1 1 0', minWidth: 0 }}>{wide}</div>
            {narrow}
        </div>
    );
}
