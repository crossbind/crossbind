import { visuallyHidden } from '../components/ui.jsx';
import { useI18n } from '../i18n/context.jsx';
import { inline } from '../../../tooling/learn/src/inline.jsx';

// A comparison's table, whose cells hold a mark or a few words. Two tools or three have a column each; more
// (`isByTool`) have a row each. crossbind comes first, tinted.
const MARKS = { yes: 'M3 8.6 6.4 12 13 4.6', no: 'M4 4 12 12M12 4 4 12' };

function Mark({ tokens, mark }) {
    const { t } = useI18n();
    return (
        <>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke={mark === 'yes' ? tokens.accentText : tokens.warn} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d={MARKS[mark]} />
            </svg>
            <span style={visuallyHidden}>{mark === 'yes' ? t('Yes') : t('No')}</span>
        </>
    );
}

function Cell({ tokens, cell }) {
    if (typeof cell === 'string') return inline(cell, tokens);
    return (
        <span className="versus-mark">
            <Mark tokens={tokens} mark={cell.mark} />
            {cell.text && <span>{cell.text}</span>}
        </span>
    );
}

export default function Versus({ tokens, tools, rows, isByTool = false }) {
    const { t } = useI18n();
    const head = isByTool ? rows.map(({ label }) => label) : tools;
    const lines = isByTool ? tools.map((tool, index) => ({ name: tool, cells: rows.map(({ cells }) => cells[index]) })) : rows.map(({ label, cells }) => ({ name: label, cells }));
    const isOurs = (line, column) => (isByTool ? line : column) === 0;
    const border = `1px solid ${tokens.border}`;
    const headBorder = `1px solid ${tokens.borderStrong}`;
    // On the page's own background, as a phone scrolls the other columns under the tools' names.
    const nameBackground = (line) => (isByTool ? `linear-gradient(${isOurs(line) ? `${tokens.tint}, ${tokens.tint}` : 'transparent, transparent'}), ${tokens.bg}` : undefined);
    return (
        <div className="versus-scroll">
            <table className={isByTool ? 'versus versus-by-tool' : 'versus'} style={{ color: tokens.textDim }}>
                <thead>
                    <tr>
                        {isByTool ? <th scope="col" style={{ background: tokens.bg, borderBottom: headBorder }}><span style={visuallyHidden}>{t('Tool')}</span></th> : <td />}
                        {head.map((name, column) => <th key={name} scope="col" style={{ background: !isByTool && isOurs(null, column) ? tokens.tint : undefined, color: tokens.text, borderBottom: headBorder }}>{name}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {lines.map(({ name, cells }, line) => (
                        <tr key={name}>
                            <th scope="row" style={{ background: nameBackground(line), color: tokens.text, borderBottom: border }}>{inline(name, tokens)}</th>
                            {cells.map((cell, column) => (
                                <td key={head[column]} style={{ background: isOurs(line, column) ? tokens.tint : undefined, borderBottom: border }}><Cell tokens={tokens} cell={cell} /></td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
