import { useState } from 'preact/hooks';
import { send, studio } from '../../api.js';
import { readBackup, writeBackup } from '../../backup.js';
import { Ask } from '../../Dialog.jsx';
import { go } from '../../router.jsx';
import { Row, Rows } from '../../Rows.jsx';
import { Result, useTask } from '../../task.jsx';
import { words } from '../../words.js';

const { projectSettings: text, app } = words;
const LATER = 30_000;

export function Name({ workspace, project, refresh }) {
    const task = useTask();
    const { write } = workspace.can;
    const rename = (event) => {
        event.preventDefault();
        const name = new FormData(event.target).get('name').trim();
        task.run(async () => {
            await send(workspace.id, `projects/${project.id}`, { name });
            await refresh();
            return text.name.saved;
        });
    };
    return (
        <Row title={text.name.title} hint={text.name.hint}>
            <form className="line" onSubmit={rename}>
                <input name="name" aria-label={text.name.label} defaultValue={project.name} maxLength={64} required readOnly={!write} autocomplete="off" spellcheck={false} />
                <button type="submit" disabled={!write || task.isBusy} title={write ? undefined : app.readOnly}>{text.name.save}</button>
            </form>
            <Result task={task} />
        </Row>
    );
}

function Backup({ data, editor, refresh }) {
    const task = useTask();
    const { workspace, project, version } = data;
    const download = () => {
        const link = Object.assign(document.createElement('a'), {
            download: `${project.name}-r${version}.json`,
            href: URL.createObjectURL(new Blob([writeBackup(data)], { type: 'application/json' })),
        });
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), LATER);
    };
    const restore = (event) => {
        const [file] = event.target.files;
        event.target.value = '';
        if (!file) return;
        task.run(async () => {
            const { files, listing } = await readBackup(await file.text(), project.id);
            const base = await editor.saveFirst();
            const saved = await studio(workspace.id, 'apply_changes', { app: project.id, base, files, listing, listingMode: 'replace' });
            await refresh();
            return text.backup.restored(saved.version);
        });
    };
    return (
        <Row title={text.backup.title} hint={text.backup.hint}>
            <div className="line">
                <button type="button" onClick={download}>{text.backup.download}</button>
                {workspace.can.write && (
                    <label className="button">
                        {text.backup.restore}
                        <input type="file" accept=".json,application/json" className="unseen" disabled={task.isBusy} onChange={restore} />
                    </label>
                )}
            </div>
            <Result task={task} />
        </Row>
    );
}

// A library has no editor and no drafts to drop.
export function Remove({ workspace, project, editor }) {
    const [isAsking, setIsAsking] = useState(false);
    const task = useTask();
    const { own } = workspace.can;
    const remove = () => task.run(async () => {
        await send(workspace.id, `projects/${project.id}`, undefined, 'DELETE');
        editor?.useTheirs();
        go('/');
    });
    return (
        <Row title={text.remove.title} hint={editor ? text.remove.hint : text.remove.library}>
            <button type="button" className="danger" aria-disabled={!own} title={own ? undefined : text.remove.owner} onClick={own ? () => setIsAsking(true) : undefined}>{text.remove.open}</button>
            {isAsking && (
                <Ask
                    title={text.remove.ask(project.name)}
                    hint={editor ? text.remove.askHint : text.remove.libraryAsk}
                    yes={text.remove.yes}
                    no={text.remove.no}
                    failure={task.failure}
                    isBusy={task.isBusy}
                    onYes={remove}
                    onClose={() => setIsAsking(false)}
                />
            )}
        </Row>
    );
}

export default function Settings({ data, editor, refresh }) {
    const { workspace, project } = data;
    return (
        <Rows>
            <Name key={project.id} workspace={workspace} project={project} refresh={refresh} />
            <Backup data={data} editor={editor} refresh={refresh} />
            <Remove workspace={workspace} project={project} editor={editor} />
        </Rows>
    );
}
