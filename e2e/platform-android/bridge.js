(() => {
    const status = document.getElementById('features');
    const report = text => { status.textContent += ' · ' + text; };
    const bridge = window.screenings;
    if (!bridge) return report('Native bridge unavailable');
    bridge.onmessage = event => {
        report(event.data === '42' ? 'Native check passed (18 + 24 = 42)' : 'Native check failed');
    };
    bridge.postMessage(new Uint8Array([18, 24]).buffer);
})();
