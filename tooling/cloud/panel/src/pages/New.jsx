import { useState } from 'preact/hooks';
import { studio } from '../api.js';
import CommandLine from '../CommandLine.jsx';
import { freeName } from '../names.js';
import Notice from '../Notice.jsx';
import { go, Link } from '../router.jsx';
import { pathTo } from '../routes.js';
import { Row, Rows } from '../Rows.jsx';
import { words } from '../words.js';

const { start: text } = words;
// The server's starter apps (signing-kit/shared/starters.js), each with its mark.
const STARTERS = [
    { id: 'take-five', mark: '5', background: '#143d34', color: '#eff4e6' },
    { id: 'reading-log', mark: 'R', background: '#1d1b2e', color: '#f0b35a' },
    { id: 'tip-split', mark: '$', background: '#b83a08', color: '#fff' },
];

export default function New({ data }) {
    const { workspace, names, mcp } = data;
    const [making, setMaking] = useState(null);
    const [failure, setFailure] = useState('');
    if (!workspace.can.write) return <Notice title={text.title} hint={words.projects.readOnly}><Link className="button primary" href="/">{words.missing.open}</Link></Notice>;

    const make = async (id) => {
        setMaking(id);
        setFailure('');
        try {
            const { app } = await studio(workspace.id, 'create_app', { name: freeName(text.starters[id], names), starter: id });
            go(pathTo('project', { project: app }));
        } catch (error) {
            setFailure(error.message);
            setMaking(null);
        }
    };
    return (
        <>
            <h1 className="large" tabIndex={-1}>{names.length ? text.title : text.first}</h1>
            <Rows>
                <Row title={text.ask.title} hint={text.ask.hint}><CommandLine label={text.ask.label} text={mcp} /></Row>
                <Row title={text.small.title} hint={text.small.hint}>
                    <div className="starters">
                        {STARTERS.map(({ id, mark, background, color }) => (
                            <button key={id} type="button" disabled={Boolean(making)} aria-busy={making === id} onClick={() => make(id)}>
                                <span className="mark" style={{ background, color }} aria-hidden="true">{mark}</span>
                                {text.starters[id]}
                            </button>
                        ))}
                    </div>
                    {failure && <p className="failure" role="alert">{failure}</p>}
                </Row>
                <Row title={text.bring.title} hint={text.bring.hint}>
                    <CommandLine label={text.bring.label} text={`npx crossbind login\nnpx crossbind cloud create my-project -w ${workspace.id}`} />
                </Row>
            </Rows>
        </>
    );
}
