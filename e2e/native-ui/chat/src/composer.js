// Bind before parsing history. Native and web submissions both wait for the
// transcript, but the user can start editing while it is still loading.
export default async function bindComposer(form, mount, ready, feedback) {
    const input = form.elements.text;
    let field;
    function send(value) {
        const text = value.trim();
        if (!text) return;
        return ready.then(({ chat, list }) => {
            chat.send(text);
            list.sent();
            feedback();
        });
    }
    input.disabled = !!mount;
    form.onsubmit = (event) => {
        event.preventDefault();
        if (field) return field.submit();
        if (input.disabled) return;
        const sent = send(input.value);
        input.value = '';
        return sent;
    };
    if (!mount) return;
    input.setAttribute('aria-hidden', 'true');
    try {
        field = await mount(input, {
            label: 'Message', origin: form.parentElement, value: input.value,
            onMessage({ kind, value }) {
                if (kind === 'change') input.value = value;
                if (kind === 'submit') return send(value);
            },
        });
        input.style.opacity = '0';
        return field;
    } catch (error) {
        input.removeAttribute('aria-hidden');
        input.disabled = false;
        console.warn('Native input unavailable, using the web composer', error);
    }
}
