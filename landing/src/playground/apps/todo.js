const input = document.querySelector('input');
const tasks = document.querySelector('ul');
const count = document.querySelector('#count');

function update() {
    const done = tasks.querySelectorAll(':checked').length;
    count.textContent = done + ' of ' + tasks.children.length + ' complete';
    console.log(count.textContent);
}

function add(title) {
    if (!title.trim()) return;
    const item = document.createElement('li');
    const label = document.createElement('label');
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.onchange = update;
    label.append(check, title.trim());
    const remove = document.createElement('button');
    remove.textContent = 'Remove';
    remove.className = 'secondary';
    remove.onclick = () => {
        item.remove();
        update();
    };
    item.append(label, remove);
    tasks.append(item);
    input.value = '';
    update();
}

document.querySelector('button').onclick = () => add(input.value);
input.onkeydown = (event) => {
    if (event.key === 'Enter' && !event.isComposing) add(input.value);
};
add('Pick up coffee');
add('Call Alex');
