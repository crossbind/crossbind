import '/crossbind.js';
import { device } from '@crossbind/extension-app/page';
import { services, groups } from './catalog.js';

const el = (id) => document.getElementById(id);
const ios = device.platform === 'ios';
const available = services.filter(({ id }) => ios || id !== 'apple-sign-in');
el('platform').textContent = ios ? 'iOS' : 'Android';

let selected = 'All';
function render() {
    const query = el('search').value.trim().toLowerCase();
    const matches = available.filter(({ id, name, description, category }) =>
        (selected === 'All' || selected === category)
        && [id, name, description, category].some(text => text.toLowerCase().includes(query)));
    for (const button of el('categories').children) {
        button.setAttribute('aria-pressed', String(button.textContent === selected));
    }
    el('heading').textContent = selected === 'All' ? 'All services' : selected;
    el('count').textContent = String(matches.length);
    el('empty').hidden = matches.length > 0;
    el('list').replaceChildren(...matches.map(({ id, name, description, category }) => {
        const link = document.createElement('a');
        link.href = './services/' + id + '/index.html';
        link.dataset.category = category;
        const title = document.createElement('strong');
        title.textContent = name;
        const detail = document.createElement('span');
        detail.textContent = description;
        link.append(title, detail);
        return link;
    }));
}

for (const name of ['All', ...groups.map(([name]) => name)]) {
    const button = document.createElement('button');
    button.textContent = name;
    button.addEventListener('click', () => {
        selected = name;
        render();
    });
    el('categories').append(button);
}
el('search').addEventListener('input', render);
el('reset').addEventListener('click', () => {
    selected = 'All';
    el('search').value = '';
    render();
});
render();
