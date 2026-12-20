import { post } from './api.js';
import Dialog from './Dialog.jsx';
import { Result, useTask } from './task.jsx';
import { words } from './words.js';

const { team: text } = words;

// A team starts without its plan: its owner goes on to Usage to start it.
export default function NewTeam({ onMade, onClose }) {
    const task = useTask();
    const submit = (event) => {
        event.preventDefault();
        const name = new FormData(event.currentTarget).get('name').trim();
        task.run(async () => {
            const { id } = await post('workspaces', { name });
            onMade(id);
            return '';
        });
    };
    return (
        <Dialog title={text.title} onClose={onClose}>
            <form className="key-form" onSubmit={submit}>
                <p>{text.hint}</p>
                <label>{text.name}<input name="name" maxLength={64} pattern="[\p{L}\p{N} ._\-]{1,64}" required autoFocus autocomplete="off" /></label>
                <Result task={task} />
                <div className="answers">
                    <button type="button" onClick={onClose}>{text.cancel}</button>
                    <button type="submit" className="primary" disabled={task.isBusy}>{text.make}</button>
                </div>
            </form>
        </Dialog>
    );
}
