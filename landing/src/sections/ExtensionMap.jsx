import { useState } from 'react';
import Logo from '../components/Logo.jsx';
import Tabs from '../components/Tabs.jsx';
import { BRAND, EXTENSION_MAP } from '../data.js';
import { guideHref } from '../guide/nav.js';
import { referenceHref } from '../reference/nav.js';
import { useI18n } from '../i18n/context.jsx';

// The flow is drawn in a fixed space, x in thousandths of the width and y in pixels, so the curves
// meet the nodes without measuring them and the prerendered page already shows them.
const FLOW_HEIGHT = 460;
const NODE_HEIGHT = 56;
const EDGES = { sourceEnd: 280, hubStart: 375, hubEnd: 625, outputStart: 720 };
const PANEL_ID = 'extension-map';
// How far an extension the chosen project leaves out fades.
const UNUSED_OPACITY = 0.42;

const nodeCentres = (count, gap) => {
    const top = (FLOW_HEIGHT - (count * NODE_HEIGHT + (count - 1) * gap)) / 2;
    return Array.from({ length: count }, (_, i) => top + i * (NODE_HEIGHT + gap) + NODE_HEIGHT / 2);
};

// The curves reach the hub in a narrow fan around its middle rather than at a single point.
const fan = (index, count, spread) => FLOW_HEIGHT / 2 + (index - (count - 1) / 2) * spread;

const inPath = (y, index, count) => {
    const mid = (EDGES.sourceEnd + EDGES.hubStart) / 2;
    const end = fan(index, count, 12);
    return `M${EDGES.sourceEnd} ${y}C${mid} ${y} ${mid} ${end} ${EDGES.hubStart} ${end}`;
};

const outPath = (y, index, count) => {
    const mid = (EDGES.hubEnd + EDGES.outputStart) / 2;
    const start = fan(index, count, 12);
    return `M${EDGES.hubEnd} ${start}C${mid} ${start} ${mid} ${y} ${EDGES.outputStart} ${y}`;
};

const accentLine = (tokens) => `color-mix(in srgb, ${tokens.accent} 45%, transparent)`;
const accentRing = (tokens) => `0 0 0 3px color-mix(in srgb, ${tokens.accent} 10%, transparent)`;
const percent = (thousandths) => `${thousandths / 10}%`;

// A preset lights the rows of its project on either side, each under the extension it names for it.
const isUsed = (preset, side, row) => preset[side].includes(row.id);
const chipOf = (preset, row) => preset.chips?.[row.id] ?? row.chip;

const rowHref = ({ href, guide, reference, anchor }) => {
    const page = (guide && guideHref(guide)) || (reference && referenceHref(reference));
    if (!page) return href;
    return anchor ? `${page}#${anchor}` : page;
};

function RowLink({ row, style, children, ...events }) {
    const { href: localize } = useI18n();
    const href = rowHref(row);
    if (!href) return <div style={style} {...events}>{children}</div>;
    return <a href={localize(href)} className="map-link" style={style} {...events}>{children}</a>;
}

function Chip({ tokens, children }) {
    return (
        <code style={{
            padding: '2px 7px',
            borderRadius: 6,
            border: `1px solid ${tokens.border}`,
            background: tokens.codeBg,
            fontFamily: tokens.mono,
            fontSize: 12,
            color: tokens.codeText,
            whiteSpace: 'nowrap',
        }}
        >
            {children}
        </code>
    );
}

function FlowNode({ tokens, row, chip, isLit, isHovered, onHover, start, width, centre }) {
    const { t } = useI18n();

    return (
        <RowLink
            row={row}
            onMouseEnter={() => onHover(true)}
            onMouseLeave={() => onHover(false)}
            style={{
                position: 'absolute',
                insetInlineStart: start,
                width,
                top: centre - NODE_HEIGHT / 2,
                height: NODE_HEIGHT,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '0 14px',
                border: `1px solid ${isLit || isHovered ? accentLine(tokens) : tokens.borderStrong}`,
                borderRadius: 12,
                background: tokens.panel,
                boxShadow: isLit ? accentRing(tokens) : 'none',
                opacity: isLit || isHovered ? 1 : UNUSED_OPACITY,
                transition: 'border-color 0.2s, box-shadow 0.2s, opacity 0.2s',
            }}
        >
            {/* As wide as the widest chip, react-native, so every title starts at the same x. */}
            <span style={{ flex: '0 0 104px' }}><Chip tokens={tokens}>{chip}</Chip></span>
            <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: tokens.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {t(row.title)}
                </div>
                <div style={{ fontSize: 12.5, color: tokens.textMuted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    <Note row={row} />
                </div>
            </div>
        </RowLink>
    );
}

// A note is a run of its own, so one left in English, as a list of tools, keeps its ellipsis at its end on a
// right-to-left page.
function Note({ row }) {
    const { t } = useI18n();
    return <bdi>{t(row.note, row.values)}</bdi>;
}

function SideLabel({ tokens, children, start, top }) {
    return (
        <div style={{
            position: 'absolute',
            insetInlineStart: start,
            top,
            fontFamily: tokens.mono,
            fontSize: 11,
            letterSpacing: 1.4,
            color: tokens.textMuted,
        }}
        >
            {children}
        </div>
    );
}

function Hub({ tokens }) {
    const { t } = useI18n();

    return (
        <div style={{
            position: 'absolute',
            insetInlineStart: percent(EDGES.hubStart),
            width: percent(EDGES.hubEnd - EDGES.hubStart),
            top: '50%',
            transform: 'translateY(-50%)',
            padding: '20px 20px 8px',
            border: `1px solid ${accentLine(tokens)}`,
            borderRadius: 18,
            background: tokens.panel,
            boxShadow: accentRing(tokens),
        }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <Logo tokens={tokens} size={32} />
                <span style={{ fontSize: 20, fontWeight: 600, letterSpacing: -0.4, color: tokens.text }}>{BRAND}</span>
            </div>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {EXTENSION_MAP.core.rows.map((row) => (
                    <li key={row.title} style={{ borderTop: `1px solid ${tokens.border}` }}>
                        <RowLink row={row} style={{ display: 'block', padding: '8px 10px', margin: '0 -10px', borderRadius: 8 }}>
                            <div style={{ fontSize: 13.5, fontWeight: 600, color: tokens.text }}>{t(row.title)}</div>
                            <div style={{ fontSize: 12.5, color: tokens.textMuted }}>{t(row.note, row.values)}</div>
                        </RowLink>
                    </li>
                ))}
            </ul>
        </div>
    );
}

function ExtensionFlow({ tokens, preset }) {
    const { t } = useI18n();
    const { sources, outputs } = EXTENSION_MAP;
    const [hovered, setHovered] = useState(null);
    const hover = (key) => (on) => setHovered(on ? key : null);
    const sourceCentres = nodeCentres(sources.rows.length, 14);
    const outputCentres = nodeCentres(outputs.rows.length, 14);
    const pathStyle = (key, isLit) => ({
        stroke: isLit || hovered === key ? tokens.accent : tokens.textMuted,
        strokeOpacity: isLit || hovered === key ? 0.9 : 0.2,
        strokeWidth: isLit || hovered === key ? 2 : 1.5,
        transition: 'stroke 0.2s, stroke-opacity 0.2s',
    });
    const side = (name, rows, centres, path, start, width) => rows.map((row, index) => ({
        key: `${name}-${row.id}`, row, centre: centres[index], path: path(centres[index], index, rows.length), start, width, isLit: isUsed(preset, name, row),
    }));
    const nodes = [
        ...side('sources', sources.rows, sourceCentres, inPath, 0, EDGES.sourceEnd),
        ...side('outputs', outputs.rows, outputCentres, outPath, EDGES.outputStart, 1000 - EDGES.outputStart),
    ];
    const labelTop = (centres) => centres[0] - NODE_HEIGHT / 2 - 30;

    return (
        <div className="extension-flow" style={{ height: FLOW_HEIGHT }}>
            <svg className="flips" viewBox={`0 0 1000 ${FLOW_HEIGHT}`} preserveAspectRatio="none" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
                {nodes.map((node) => (
                    <path key={node.key} d={node.path} fill="none" vectorEffect="non-scaling-stroke" style={pathStyle(node.key, node.isLit)} />
                ))}
            </svg>

            <SideLabel tokens={tokens} start={0} top={labelTop(sourceCentres)}>{t(sources.label)}</SideLabel>
            <SideLabel tokens={tokens} start={percent(EDGES.outputStart)} top={labelTop(outputCentres)}>{t(outputs.label)}</SideLabel>

            {nodes.map((node) => (
                <FlowNode
                    key={node.key}
                    tokens={tokens}
                    row={node.row}
                    chip={chipOf(preset, node.row)}
                    isLit={node.isLit}
                    isHovered={hovered === node.key}
                    onHover={hover(node.key)}
                    start={percent(node.start)}
                    width={percent(node.width)}
                    centre={node.centre}
                />
            ))}

            <Hub tokens={tokens} />
        </div>
    );
}

function Arrow({ tokens }) {
    return (
        <svg className="extension-map-arrow flips" width="40" height="16" viewBox="0 0 40 16" fill="none" aria-hidden="true" style={{ color: tokens.textMuted }}>
            <path d="M2 8h34M30 2l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeOpacity="0.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

// Where the flow has no room: the three columns as panels, each row with its extension and the chosen project's own lit.
function Panel({ tokens, heading, rows, preset, side, highlight }) {
    const { t } = useI18n();

    return (
        <div style={{
            border: `1px solid ${highlight ? accentLine(tokens) : tokens.borderStrong}`,
            borderRadius: 14,
            background: tokens.panel,
            overflow: 'hidden',
        }}
        >
            <h3 style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                margin: 0,
                padding: '12px 16px',
                borderBottom: `1px solid ${tokens.border}`,
                fontFamily: tokens.mono,
                fontSize: 11,
                fontWeight: 400,
                letterSpacing: 1.4,
                color: tokens.textMuted,
            }}
            >
                {heading}
            </h3>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {rows.map((row, index) => {
                    const isLit = !side || isUsed(preset, side, row);
                    return (
                        <li key={row.title} style={{ borderTop: index ? `1px solid ${tokens.border}` : 'none', opacity: isLit ? 1 : UNUSED_OPACITY, transition: 'opacity 0.2s' }}>
                            <RowLink row={row} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 16px' }}>
                                {side ? <Chip tokens={tokens}>{chipOf(preset, row)}</Chip> : null}
                                <div style={{ minWidth: 0 }}>
                                    <div style={{ fontSize: 14, fontWeight: 600, color: tokens.text }}>{t(row.title)}</div>
                                    <div style={{ marginTop: 2, fontSize: 13, color: tokens.textMuted }}><Note row={row} /></div>
                                </div>
                            </RowLink>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

export default function ExtensionMap({ tokens }) {
    const { t } = useI18n();
    const { title, lede, sources, core, outputs, presets } = EXTENSION_MAP;
    const [active, setActive] = useState(presets[0].id);
    const preset = presets.find((item) => item.id === active);
    const tabs = presets.map((item) => ({ id: item.id, label: t(item.label) }));

    return (
        <section id="extensions" style={{ padding: 'clamp(80px, 8.5vw, 120px) var(--content-x)' }}>
            <div style={{ marginBottom: 36, textAlign: 'center' }}>
                <h2 style={{ fontSize: 'clamp(36px, 9vw, 42px)', margin: '0 0 12px', fontWeight: 600, letterSpacing: -1, color: tokens.text }}>{t(title)}</h2>
                <p style={{ fontSize: 16, lineHeight: 1.6, color: tokens.textDim, margin: '0 auto', maxWidth: 680 }}>{t(lede)}</p>
            </div>

            <Tabs
                tokens={tokens}
                label={t('Projects')}
                tabs={tabs}
                panelId={PANEL_ID}
                active={active}
                onSelect={setActive}
                style={{ flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginBottom: 36 }}
                tabStyle={(selected) => ({
                    padding: '10px 18px',
                    border: 'none',
                    borderRadius: 999,
                    background: selected ? tokens.text : (tokens.isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.08)'),
                    color: selected ? tokens.bg : tokens.textDim,
                    fontFamily: tokens.sans,
                    fontSize: 14.5,
                    lineHeight: 1.4,
                })}
            />

            <div role="tabpanel" id={PANEL_ID} aria-labelledby={`${PANEL_ID}-${active}`}>
                <ExtensionFlow tokens={tokens} preset={preset} />

                <div className="extension-map">
                    <Panel tokens={tokens} heading={t(sources.label)} rows={sources.rows} preset={preset} side="sources" />
                    <Arrow tokens={tokens} />
                    <Panel
                        tokens={tokens}
                        heading={(
                            <>
                                <Logo tokens={tokens} size={16} />
                                <span style={{ fontFamily: tokens.sans, fontSize: 14, fontWeight: 600, letterSpacing: 0, color: tokens.text }}>{BRAND}</span>
                            </>
                        )}
                        rows={core.rows}
                        preset={preset}
                        highlight
                    />
                    <Arrow tokens={tokens} />
                    <Panel tokens={tokens} heading={t(outputs.label)} rows={outputs.rows} preset={preset} side="outputs" />
                </div>
            </div>
        </section>
    );
}
