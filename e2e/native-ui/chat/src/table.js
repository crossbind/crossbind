import { list, views } from '@crossbind/extension-native-ui/page';
import { messageRows } from './message-rows.js';

export function transcriptWindow(chat) {
    return list.createWindow({
        get length() { return chat.length; },
        rows: (from, to) => messageRows(chat, from, to),
    }, 'end');
}

export default async function table(view, chat) {
    const history = transcriptWindow(chat);
    function update(event) {
        const delta = history.change(event);
        if (delta) return mounted.update(delta);
    }
    const mounted = await views.mount('transcript', view, {
        props: history.initial,
        origin: view.parentElement,
        onMessage: update,
    });
    return { arrived: () => update('arrived'), sent: () => update('sent') };
}
