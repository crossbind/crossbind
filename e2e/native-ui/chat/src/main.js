import '/crossbind.js';
import { actions, haptics, keyboard, navigation, screens, sheet, textInput, transition } from '@crossbind/extension-native-ui/page';
import '@crossbind/extension-native-ui/motion.css';
import { device } from '@crossbind/core-app-page';
import chats from './chats.js';
import conversation from './conversation.js';
import transcript from './transcript.js';
import table from './table.js';
import bindComposer from './composer.js';

const $ = (selector) => document.querySelector(selector);
const stored = fetch('/messages.json').then((response) => response.json());
const mobile = ['ios', 'android'].includes(device.platform);
const display = import.meta.env.CHAT_TABLE && mobile ? table : transcript;
const ready = stored.then(async (messages) => {
    const chat = conversation(messages);
    return { chat, list: await display($('#transcript'), chat) };
});
const composer = $('#composer');
const input = composer.elements.text;
const [{ chat, list }, field] = await Promise.all([
    ready,
    bindComposer(composer, import.meta.env.CHAT_INPUT && mobile ? textInput.mount : null,
        ready, () => haptics.impact('light')),
]);
const blurInput = () => (field ? field.blur() : input.blur());
const root = document.documentElement;
const screen = $('#chats');
const show = () => {
    const inChat = location.hash !== '#chats';
    screen.hidden = inChat;
    $('#chat').hidden = !inChat;
    if (!inChat && !screen.childElementCount) screen.innerHTML = chats();
};
const go = navigation(show, { predictive: true });
show();
$('#back').onclick = () => {
    blurInput();
    if (history.state?.cbDepth) go.back();
    else {
        history.replaceState({ cbDepth: 0 }, '', '#chats');
        transition(show, 'back');
    }
};
screen.onclick = ({ target }) => {
    if (target.closest('button')) go.push('#chat');
};

setInterval(() => {
    chat.receive();
    list.arrived();
}, 1000);
$('#more').onclick = async () => {
    await blurInput();
    const choice = await actions.show({ title: 'Camille', items: [
        { id: 'newest', title: 'Dernier message' }, { id: 'back', title: 'Discussions' },
    ] });
    if (choice === 'newest') list.sent();
    if (choice === 'back') $('#back').click();
};
$('#attach').onclick = async () => {
    await blurInput();
    const choice = await sheet.present({ title: 'Ajouter', items: [
        { id: 'date', title: 'Date' }, { id: 'time', title: 'Heure' },
    ] });
    if (!choice) return;
    const text = choice === 'date' ? await screens.open('calendar') :
        new Date().toLocaleTimeString('fr', { hour: '2-digit', minute: '2-digit' });
    if (text) {
        const next = input.value + (input.value ? ' ' : '') + text;
        if (field) await field.setValue(next);
        else input.value = next;
        haptics.selection();
    }
};
// WKWebView can pan its layout viewport to the focused input. Keep the entire chat,
// including the header, inside the visible part without counting the keyboard twice.
let nativeInset = 0;
function fitChat() {
    if (device.platform !== 'ios' || !window.visualViewport) return;
    const { pageTop } = window.visualViewport;
    const height = Math.min(window.visualViewport.height, window.innerHeight - nativeInset);
    root.toggleAttribute('data-keyboard', height + 50 < window.innerHeight);
    $('#chat').style.top = pageTop + 'px';
    $('#chat').style.height = height + 'px';
}
window.visualViewport?.addEventListener('resize', fitChat);
window.visualViewport?.addEventListener('scroll', fitChat);
fitChat();
const stop = await keyboard.onChange(({ visible, height }) => {
    nativeInset = field && visible ? height : 0;
    root.toggleAttribute('data-keyboard', visible);
    fitChat();
});
addEventListener('pagehide', () => { stop(); go.dispose(); }, { once: true });
