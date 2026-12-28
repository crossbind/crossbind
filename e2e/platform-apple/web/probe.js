const result = document.getElementById('result');
let input = 0;
let latest = 0;

async function callProbe(value) {
    const request = ++latest;
    try {
        const bridge = window.webkit?.messageHandlers?.probe;
        if (!bridge) throw new Error('The native probe is unavailable.');
        const answer = await bridge.postMessage(value);
        if (request === latest) result.textContent = `C++ ${answer.cpp} · Rust ${answer.rust}`;
    } catch (error) {
        if (request === latest) result.textContent = `Error: ${error.message}`;
    }
}

document.getElementById('next').onclick = () => callProbe(++input);
document.getElementById('invalid').onclick = () => callProbe(1.5);
// Only the simulator test launch registers a second reply channel.
async function start() {
    await callProbe(input);
    const verification = window.webkit?.messageHandlers?.verification;
    if (!verification) return;
    const first = result.textContent;
    const invalid = [];
    for (const bad of [1.5, 2147483648, true, '0']) {
        await callProbe(bad);
        invalid.push(result.textContent);
    }
    await callProbe(2);
    const recovered = result.textContent;
    await callProbe(2147483647);
    await verification.postMessage({ first, invalid, recovered, boundary: result.textContent });
}
start();
