// Puts the greeting on the page and, once it is on screen, says so through the native function.
export async function shown(greet) {
    document.querySelector('#greeting').textContent = await greet('you');
    await new Promise((resolve) => { requestAnimationFrame(() => { setTimeout(resolve); }); });
    await greet(`shown ${Date.now()}`);
}
