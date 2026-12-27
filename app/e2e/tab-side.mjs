// The Simulator's tabs are in the screen's last part, where the chosen one alone is green, the app's accent.
const TABS_SHARE = 0.09;
const LEAD = 40;

// The side of the screen the chosen tab is on in a screenshot, a BMP's bytes: 'left', 'right', or null where none is.
export function chosenSideIn(bmp) {
    const [start, width, signed, bits] = [bmp.readUInt32LE(10), bmp.readInt32LE(18), bmp.readInt32LE(22), bmp.readUInt16LE(28)];
    const height = Math.abs(signed);
    const stride = Math.ceil((width * bits) / 32) * 4;
    let count = 0;
    let sum = 0;
    for (let up = 0; up < height * TABS_SHARE; up += 1) {
        const row = start + (signed > 0 ? up : height - 1 - up) * stride;
        for (let x = 0; x < width; x += 1) {
            const at = row + (x * bits) / 8;
            const green = bmp[at + 1];
            if (green - bmp[at] < LEAD || green - bmp[at + 2] < LEAD) continue;
            count += 1;
            sum += x;
        }
    }
    if (count === 0) return null;
    return sum / count < width / 2 ? 'left' : 'right';
}
