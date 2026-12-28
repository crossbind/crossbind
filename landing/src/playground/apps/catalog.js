import { libraries } from './database.js';

const search = document.querySelector('input');
const list = document.querySelector('ul');
const status = document.querySelector('[role=status]');
const { rows, engine } = await libraries();

function render() {
    const term = search.value.trim().toLowerCase();
    const visible = rows.filter(({ name, category }) =>
        (name + ' ' + category).toLowerCase().includes(term));
    status.textContent = engine + ' · ' + visible.length + ' libraries';
    list.replaceChildren(...visible.map(({ name, category }) => {
        const item = document.createElement('li');
        const label = document.createElement('strong');
        label.textContent = name;
        item.append(label, category);
        return item;
    }));
    console.log(status.textContent);
}

search.oninput = render;
render();
