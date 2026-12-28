import { controls } from '@crossbind/extension-native-ui/page';

const native = Boolean(process.env.CROSSBIND_PLATFORM);
const home = document.querySelector('#home');
const settings = document.querySelector('#settings');

function show(id) {
    home.hidden = id !== 'home';
    settings.hidden = id !== 'settings';
    console.log('Selected', id);
}

async function select(id) {
    if (native) await controls.update({ selected: id });
    show(id);
}

if (native) {
    await controls.mount({
        tabs: [
            { id: 'home', title: 'Home', symbol: 'house' },
            { id: 'settings', title: 'Settings', symbol: 'gearshape' },
        ],
        accentColor: { light: '#166534', dark: '#7afa96' },
        keyboardResize: true,
    }, ({ id }) => show(id));
} else {
    const nav = document.querySelector('nav');
    nav.hidden = false;
    nav.children[0].onclick = () => show('home');
    nav.children[1].onclick = () => show('settings');
}

home.querySelector('button').onclick = () => select('settings');
settings.querySelector('button').onclick = () => {
    const name = settings.querySelector('input').value.trim();
    home.querySelector('h1').textContent = name ? 'Hello, ' + name : 'Welcome back';
    select('home');
};
