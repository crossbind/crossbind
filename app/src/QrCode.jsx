import { qrMatrix } from '@crossbind/extension-app/src/utils/qrMatrix.js';

// The light edge a reader needs around the code, in modules.
const QUIET = 4;

// An address as a QR code, dark on light in both themes, which every reader takes.
export default function QrCode({ text }) {
    const { size, modules } = qrMatrix(text);
    const side = size + 2 * QUIET;
    const dark = modules.flatMap((row, y) => row.flatMap((isDark, x) => (isDark ? [`M${x} ${y}h1v1h-1z`] : []))).join('');
    return (
        <svg class="qr" viewBox={`${-QUIET} ${-QUIET} ${side} ${side}`} shape-rendering="crispEdges" role="img" aria-label={text}>
            <path d={dark} />
        </svg>
    );
}
