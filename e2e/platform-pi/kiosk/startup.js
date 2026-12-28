// CROSSBIND_APP_CONSOLE forwards messages only when requested by the launcher.
// The shared TV script creates the films and computes the Wasm status at startup.
window.addEventListener('load', function () {
    if (!window.webkit?.messageHandlers?.crossbind_console) return;
    window.requestAnimationFrame(function () {
        const { platform, arch } = window.__crossbind_device;
        console.log('KIOSK_READY', {
            platform, arch, url: location.href, ready: document.readyState, title: document.title,
            viewport: [window.innerWidth, window.innerHeight],
            films: Array.from(document.querySelectorAll('#films button'), film => film.textContent),
            features: document.getElementById('features').textContent,
        });
    });
});
