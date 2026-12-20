import { qrMatrix } from '../../../../extensions/app/src/utils/qrMatrix.js';

const QUIET = 4;

// Dark on white in both themes, with the four empty modules a reader looks for around it.
export default function QrCode({ text, label }) {
    const { modules } = qrMatrix(text);
    const size = modules.length + 2 * QUIET;
    const dark = modules.flatMap((row, y) => row.map((isDark, x) => (isDark ? `M${x + QUIET} ${y + QUIET}h1v1h-1z` : ''))).join('');
    return (
        <svg className="qr" viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label} shapeRendering="crispEdges">
            <path fill="#fff" d={`M0 0h${size}v${size}H0z`} />
            <path fill="#000" d={dark} />
        </svg>
    );
}
