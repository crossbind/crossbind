import { Row, Rows } from '../Rows.jsx';
import { words } from '../words.js';

const { operations: text } = words;
const DAY = 86400000;
const dayOf = (at) => new Date(at).toISOString().slice(0, 10);

function List({ items, none }) {
    if (!items.length) return <p>{none}</p>;
    return <ul className="items">{items.map(([name, detail], n) => <li key={n}><span><b>{name}</b><small>{detail}</small></span></li>)}</ul>;
}

// What runs across every workspace, for an operator: the server reads it only for one.
export default function Operations({ data }) {
    const { summary, studio, usage } = data.operations;
    return (
        <>
            <div className="heading">
                <div>
                    <h1 tabIndex={-1}>{text.title}</h1>
                    <p>{text.lead}</p>
                </div>
            </div>
            <Rows>
                <Row title={text.totals.title} hint={text.totals.hint}>
                    <List items={Object.entries(text.totals.names).map(([key, name]) => [String(summary[key]), name])} none="" />
                </Row>
                <Row title={text.apps.title} hint={text.apps.hint}>
                    <List items={studio.map((one) => [dayOf(one.day * DAY), text.apps.line(one)])} none={text.apps.none} />
                </Row>
                <Row title={text.runners.title} hint={text.runners.hint}>
                    <List items={usage.map((one) => [one.period, text.runners.line(one.seconds)])} none={text.runners.none} />
                </Row>
            </Rows>
        </>
    );
}
