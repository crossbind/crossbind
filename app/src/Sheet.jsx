import { useEffect, useRef } from 'react';
import { useLayer } from './layers.js';

// A sheet of the page's own, a <dialog> shown modal over the page, which nothing past the page draws: on a phone at the
// screen's foot, on a desktop in its middle. Escape, Back and a press outside it are its Cancel's.
export default function Sheet({ isOpen, label, onCancel, children }) {
    const dialog = useRef(null);
    useLayer(isOpen, onCancel);
    useEffect(() => {
        const shown = dialog.current;
        if (isOpen && !shown.open) shown.showModal();
        if (!isOpen && shown.open) shown.close();
    }, [isOpen]);
    const cancel = (event) => {
        event.preventDefault();
        onCancel();
    };
    return (
        <dialog ref={dialog} class="sheet" aria-label={label} onCancel={cancel} onClick={(event) => event.target === event.currentTarget && onCancel()}>
            {isOpen && <div class="in">{children}</div>}
        </dialog>
    );
}
