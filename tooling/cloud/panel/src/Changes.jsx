import { useMemo } from 'preact/hooks';
import { highlight } from '../../../learn/src/highlight.jsx';
import { changesOf } from './diff.js';
import { TOKENS } from './turbo.jsx';
import { words } from './words.js';

const SIGN = { add: '+', drop: '-', same: ' ' };

// What changed between two texts, in the code window's colours.
export default function Changes({ before, after, note }) {
    const rows = useMemo(() => changesOf(before, after), [before, after]);
    return (
        <div className="changes ltr" tabIndex={0}>
            {note && <p>{note}</p>}
            {rows.length === 0 && <p>{words.versions.none}</p>}
            {rows.map((row, i) => (row.kind === 'gap'
                ? <div key={i} className="gap">{`     ${words.versions.gap(row.count)}`}</div>
                : (
                    <div key={i} className={row.kind}>
                        <span className="line-number">{`${String(row.line).padStart(4)} ${SIGN[row.kind]} `}</span>
                        {row.kind === 'drop' ? <span>{row.text}</span> : highlight(row.text, TOKENS)}
                    </div>
                )))}
        </div>
    );
}
