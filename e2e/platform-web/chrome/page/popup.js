const runtime = (globalThis.browser ?? globalThis.chrome).runtime;
const result = document.querySelector('output');
runtime.sendMessage({ type: 'add', a: 19, b: 23 }).then(
    reply => { result.textContent = reply?.error ?? reply?.value ?? 'No response'; },
    error => { result.textContent = error.message; },
);
