import { useEffect, useRef } from 'react';
import { useLayer } from './layers.js';
import { coverTabs } from './phone.js';

// A sheet of the page's own, a <dialog> shown modal over the page, which nothing past the page draws: on a phone at the
// screen's foot, on a desktop in its middle. Escape, Back and a press outside it are its Cancel's. A sheet of an area is
// up only while its area shows, as one modal in a hidden area would leave the page taking no press: one opened as its
// area does not show waits for it, as a link's check that ends on another area, and one whose area hides while it is up
// closes as its Cancel does.
export default function Sheet({
    isOpen, isShown = true, label, onCancel, children,
}) {
    const dialog = useRef(null);
    const isUp = isOpen && isShown;
    useLayer(isUp, onCancel);
    useEffect(() => {
        if (isOpen && !isShown) onCancel();
    }, [isShown]);
    // Two Escapes at once close a <dialog> past its Cancel, before the page does.
    useEffect(() => {
        if (!isUp) return undefined;
        const shown = dialog.current;
        shown.showModal();
        coverTabs(true);
        return () => {
            shown.close();
            coverTabs(false);
        };
    }, [isUp]);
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
