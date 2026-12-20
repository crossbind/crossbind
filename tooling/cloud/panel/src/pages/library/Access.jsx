import { useState } from 'preact/hooks';
import { send } from '../../api.js';
import Choice from '../../Choice.jsx';
import CommandLine from '../../CommandLine.jsx';
import { Ask } from '../../Dialog.jsx';
import { ago } from '../../format.js';
import { ACCESS, accessOf, repositoryOf, workflowOf } from '../../library.js';
import { Row, Rows } from '../../Rows.jsx';
import { Result, useTask } from '../../task.jsx';
import { words } from '../../words.js';

const { library: text } = words;
const { make, made: shown, keys: listed } = text;
const day = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' });
const DEFAULTS = { github: 'github-actions', key: 'ci' };

// org/tools/.github/workflows/build.yml@refs/heads/main as people say it: org/tools, build.yml on main.
const trusted = (workflow) => workflow.replace(/\/\.github\/workflows\/(.+)@refs\/heads\/(.+)$/, ', $1 on $2');

function Key({ one, onRevoke }) {
    const level = accessOf(one.scopes);
    const what = [one.kind === 'github' ? trusted(one.workflow) : make.kinds.key.title, level ? make.levels[level].title : one.scopes.join(', ')];
    const when = [one.last_used ? listed.used(ago(one.last_used)) : listed.unused, listed.ends(day.format(one.expires))];
    return (
        <li>
            <span>
                <b>{one.label}</b>
                <small>{what.join(' · ')}</small>
                <small>{when.join(', ')}</small>
            </span>
            <button type="button" className="danger" onClick={() => onRevoke(one)}>{listed.revoke}</button>
        </li>
    );
}

function Keys({ data, refresh }) {
    const [asked, setAsked] = useState(null);
    const task = useTask();
    const { workspace, project, library } = data;
    const revoke = () => task.run(async () => {
        await send(workspace.id, `projects/${project.id}/grants/${asked.id}`, undefined, 'DELETE');
        await refresh();
        setAsked(null);
        return '';
    });
    return (
        <Row title={listed.title} hint={listed.hint}>
            {library.keys.length ? <ul className="items">{library.keys.map((one) => <Key key={one.id} one={one} onRevoke={setAsked} />)}</ul> : <p>{listed.none}</p>}
            {asked && (
                <Ask title={listed.ask(asked.label)} hint={listed.askHint} yes={listed.yes} no={listed.no} failure={task.failure} isBusy={task.isBusy} onYes={revoke} onClose={() => setAsked(null)} />
            )}
        </Row>
    );
}

function GitHubFields() {
    return (
        <>
            <label>{make.repository}<input name="repository" placeholder="https://github.com/owner/name" aria-describedby="repository-hint" required autocomplete="off" spellcheck={false} /></label>
            <small id="repository-hint">{make.repositoryHint}</small>
            <div className="line">
                <label>{make.file}<input name="file" defaultValue="build.yml" required autocomplete="off" spellcheck={false} /></label>
                <label>{make.branch}<input name="branch" defaultValue="main" required autocomplete="off" spellcheck={false} /></label>
            </div>
            <details>
                <summary>{make.private}</summary>
                <p>{make.privateHint('gh api repos/owner/name --jq .id')}</p>
                <label>{make.id}<input name="repositoryId" inputMode="numeric" pattern="[1-9][0-9]{0,19}" autocomplete="off" /></label>
            </details>
        </>
    );
}

// What the server takes for a key of this form: GitHub Actions trusts a workflow, an API key is a secret.
function grantOf(kind, form) {
    const scopes = ACCESS.find(({ id }) => id === form.get('access')).scopes;
    const label = form.get('label').trim();
    if (kind === 'key') return { kind, label, scopes };
    const repository = repositoryOf(form.get('repository'));
    if (!repository) throw new Error(make.notRepository);
    const id = form.get('repositoryId').trim();
    return { kind, label, scopes, workflow: workflowOf(repository, form.get('file').trim(), form.get('branch').trim()), ...(id && { repositoryId: id }) };
}

function Make({ data, onMade, refresh }) {
    const [kind, setKind] = useState('github');
    const [level, setLevel] = useState('build');
    const task = useTask();
    const { workspace, project } = data;
    const submit = (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        task.run(async () => {
            const grant = grantOf(kind, form);
            const answer = await send(workspace.id, `projects/${project.id}/grants`, grant);
            onMade({ ...answer, kind, file: form.get('file')?.replace(/^\.github\/workflows\//, '') });
            await refresh();
            return '';
        });
    };
    return (
        <Row title={make.title} hint={make.hint}>
            <form className="key-form" onSubmit={submit}>
                <fieldset className="choices">
                    {['github', 'key'].map((id) => <Choice key={id} name="kind" value={id} checked={kind === id} title={make.kinds[id].title} hint={make.kinds[id].hint} onChange={() => setKind(id)} />)}
                </fieldset>
                {kind === 'github' && <GitHubFields />}
                <label>{make.name}<input key={kind} name="label" defaultValue={DEFAULTS[kind]} maxLength={64} pattern="[\w .\-]{1,64}" required autocomplete="off" /></label>
                <fieldset className="choices">
                    <legend>{make.access}</legend>
                    {ACCESS.map(({ id }) => <Choice key={id} name="access" value={id} checked={level === id} title={make.levels[id].title} hint={make.levels[id].hint} onChange={() => setLevel(id)} />)}
                </fieldset>
                <details>
                    <summary>{make.details}</summary>
                    <p className="mono">{ACCESS.find(({ id }) => id === level).scopes.join(', ')}</p>
                </details>
                <div className="line"><button type="submit" className="primary" disabled={task.isBusy}>{kind === 'github' ? make.trust : make.create}</button></div>
                <Result task={task} />
            </form>
        </Row>
    );
}

function Made({ data, made, onDone }) {
    const { workspace, project, library } = data;
    const settings = { CROSSBIND_CLOUD_URL: library.api, CROSSBIND_WORKSPACE: workspace.id, CROSSBIND_PROJECT: project.id };
    if (made.kind === 'key') {
        const lines = Object.entries(settings).map(([name, value]) => `${name}=${value}`);
        return (
            <Row title={shown.key} hint={shown.keyHint}>
                <CommandLine label={make.kinds.key.title} text={made.token} />
                <CommandLine label={shown.label} text={`${lines.join('\n')}\nnpx crossbind cloud compile project.json`} />
                <div className="line"><button type="button" className="primary" onClick={onDone}>{shown.done}</button></div>
            </Row>
        );
    }
    const env = Object.entries({ ...settings, CROSSBIND_OIDC_GRANT: made.id }).map(([name, value]) => `  ${name}: ${value}`);
    const yaml = ['permissions:', '  contents: read', '  id-token: write', 'env:', ...env, 'steps:', '  - run: npx crossbind cloud compile project.json'].join('\n');
    return (
        <Row title={shown.github} hint={shown.githubHint(`.github/workflows/${made.file}`)}>
            <CommandLine label={shown.label} text={yaml} />
            <div className="line"><button type="button" className="primary" onClick={onDone}>{shown.done}</button></div>
        </Row>
    );
}

export default function Access({ data, refresh }) {
    const [made, setMade] = useState(null);
    const { workspace, project, library } = data;
    const { addresses } = text;
    return (
        <Rows>
            {library.keys ? <Keys data={data} refresh={refresh} /> : <Row title={listed.title} hint={listed.admin} />}
            {library.keys && (made ? <Made data={data} made={made} onDone={() => setMade(null)} /> : <Make data={data} onMade={setMade} refresh={refresh} />)}
            <Row title={addresses.title} hint={addresses.hint}>
                <CommandLine label={addresses.api} text={`${library.api}/v1/workspaces/${workspace.id}/projects/${project.id}`} />
                <CommandLine label={addresses.mcp} text={`${library.api}/mcp`} />
            </Row>
        </Rows>
    );
}
