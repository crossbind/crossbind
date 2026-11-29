import { useEffect, useRef } from 'react';

// The page's own history entries: one for each layer that shows over an area's root, a page under the area or a sheet,
// so that Back, which on Android goes back in the WebView's history, closes what is on top. The page reads nothing of an
// entry, its state or its address: a popstate closes the layer on top, and no more. A layer the page closes itself
// takes its entry with it, so that no Back is left that does nothing.
const layers = [];
let ownBacks = 0;

addEventListener('popstate', () => {
    if (ownBacks > 0) {
        ownBacks -= 1;
        return;
    }
    layers.pop()?.close();
});

// An entry while `isOpen`, as the layer shows; Back closes the layer with `close`.
export function useLayer(isOpen, close) {
    const closing = useRef(close);
    closing.current = close;
    useEffect(() => {
        if (!isOpen) return undefined;
        const layer = { close: () => closing.current() };
        layers.push(layer);
        history.pushState(null, '');
        return () => {
            const at = layers.indexOf(layer);
            if (at < 0) return;
            layers.splice(at, 1);
            ownBacks += 1;
            history.back();
        };
    }, [isOpen]);
}
