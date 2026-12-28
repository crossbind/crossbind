const display = document.querySelector('output');
let count = 0;

function update(value) {
    count = value;
    display.textContent = count;
    console.log('Count', count);
}

document.querySelector('#minus').onclick = () => update(count - 1);
document.querySelector('#plus').onclick = () => update(count + 1);
document.querySelector('#reset').onclick = () => update(0);
update(count);
