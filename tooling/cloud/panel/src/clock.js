// The server's time, which its links end by and its versions are dated with. A computer's own clock may be minutes off;
// under half a minute the difference is the answer's way here and the header's whole seconds.
const WITHIN = 30_000;
let skew = 0;

export function setClock(date, own = Date.now()) {
    const difference = Date.parse(date) - own;
    if (Number.isFinite(difference)) skew = Math.abs(difference) > WITHIN ? difference : 0;
}

export const now = () => Date.now() + skew;
