import { useSyncExternalStore } from 'preact/compat';

// The frames of a page share a process, and an app whose loop never ends holds it for all of them. Chrome lets go of it about
// ten seconds after its last frame is gone (measured on 158 and 159); a frame added before that joins the held one. So once
// an app stops answering, every frame is taken away and none is added until then.
const RELEASE = 12_000;
const told = new Set();
let waits = 0;

const change = (by) => {
    waits += by;
    told.forEach((tell) => tell());
};
const listen = (tell) => {
    told.add(tell);
    return () => told.delete(tell);
};

export function release() {
    change(1);
    setTimeout(change, RELEASE, -1);
}
// Whether an app may start now.
export const useIsClear = () => useSyncExternalStore(listen, () => waits === 0);
