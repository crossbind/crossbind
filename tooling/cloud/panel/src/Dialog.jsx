import { useEffect, useId, useRef } from 'preact/hooks';
import Icon from './Icon.jsx';
import { words } from './words.js';

// The browser's own modal window: it holds the focus, Escape closes it, and the focus goes back to what opened it. A
// click beside it closes it too.
export default function Dialog({ title, onClose, className = '', children }) {
    const element = useRef(null);
    const titleId = useId();
    useEffect(() => {
        const dialog = element.current;
        dialog.showModal();
        // Taken away by its own answer, as No or a save, it is closed first, so that the focus goes back to what opened
        // it; that close is not the person's, and tells no one.
        return () => {
            if (!dialog.open) return;
            dialog.dataset.gone = '';
            dialog.close();
        };
    }, []);
    const beside = (event) => event.target === element.current && element.current.close();
    const closed = (event) => event.currentTarget.dataset.gone === undefined && onClose?.();
    return (
        <dialog ref={element} className={className} aria-labelledby={titleId} onClose={closed} onClick={beside}>
            <div className="dialog-inside">
                <header>
                    <h2 id={titleId}>{title}</h2>
                    <button type="button" className="square" aria-label={words.close} onClick={() => element.current.close()}><Icon name="close" size={15} /></button>
                </header>
                {children}
            </div>
        </dialog>
    );
}

// A question before something that cannot be undone. It names what will happen on its button.
export function Ask({ title, hint, yes, no, failure, isBusy, onYes, onClose }) {
    return (
        <Dialog title={title} onClose={onClose}>
            <p>{hint}</p>
            {failure && <p className="failure" role="alert">{failure}</p>}
            <div className="answers">
                <button type="button" autoFocus onClick={onClose}>{no}</button>
                <button type="button" className="danger" disabled={isBusy} onClick={onYes}>{yes}</button>
            </div>
        </Dialog>
    );
}
