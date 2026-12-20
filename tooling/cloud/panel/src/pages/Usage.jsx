import { now } from '../clock.js';
import CommandLine from '../CommandLine.jsx';
import { monthEnds } from '../format.js';
import { Row, Rows } from '../Rows.jsx';
import { words } from '../words.js';

const { usage: text } = words;
const time = new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' });
const day = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' });
const dayOf = (at) => day.format(typeof at === 'string' ? Date.parse(at) : at);
const dayAndTime = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
const minutes = (seconds) => Math.floor(seconds / 60);
const FULL = 0.9;

function Meter({ label, used, limit, note }) {
    const share = limit > 0 ? Math.min(1, used / limit) : 1;
    return (
        <div className={share >= FULL ? 'meter full' : 'meter'} role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={limit} aria-valuenow={Math.min(used, limit)} aria-valuetext={text.of(used, limit)}>
            <div><span>{label}</span><b>{text.of(used, limit)}</b></div>
            <div className="bar"><i style={{ width: `${share * 100}%` }} /></div>
            {note && <small>{note}</small>}
        </div>
    );
}

function Apps({ apps }) {
    return (
        <Row title={text.apps.title} hint={text.apps.hint(time.format(apps.resets))}>
            <div className="meters">
                {['revisions', 'handoffs', 'downloads'].map((name) => <Meter key={name} label={text.apps[name]} used={apps.used[name]} limit={apps.limits[name]} />)}
            </div>
        </Row>
    );
}

function Builds({ usage, kept }) {
    const { playground, builds } = usage;
    const period = builds?.period ? text.builds.period(dayOf(builds.period.ends)) : text.builds.month(dayAndTime.format(monthEnds(now())));
    return (
        <Row title={text.builds.title} hint={text.builds.hint}>
            <div className="meters">
                <Meter label={text.builds.compiles} used={playground.limit - playground.remaining} limit={playground.limit} />
                {builds && (builds.opensOn
                    ? <p>{text.builds.opens(dayOf(builds.opensOn))}</p>
                    : <Meter label={text.builds.minutes} used={minutes(builds.usedSeconds)} limit={minutes(builds.limitSeconds)}
                        note={builds.reservedSeconds ? `${period} ${text.builds.reserved(Math.ceil(builds.reservedSeconds / 60))}` : period} />)}
            </div>
            {kept && <p>{text.builds.kept(text.days(kept))}</p>}
        </Row>
    );
}

export default function Usage({ data }) {
    const { workspace, usage, apps } = data;
    return (
        <>
            <div className="heading">
                <div>
                    <h1 tabIndex={-1}>{text.title}</h1>
                    <p className="saved">{text.lead(text.planOf[usage.plan], workspace.name)}</p>
                </div>
            </div>
            <Rows>
                <Apps apps={apps} />
                <Builds usage={usage} kept={usage.retention} />
                <Row title={text.terminal}>
                    <CommandLine label={text.terminal} text={`npx crossbind cloud usage -w ${workspace.id}`} />
                </Row>
            </Rows>
        </>
    );
}
