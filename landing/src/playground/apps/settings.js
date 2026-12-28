const article = document.querySelector('article');
const [sepia, size] = document.querySelectorAll('input');

function apply() {
    article.classList.toggle('sepia', sepia.checked);
    article.style.fontSize = size.value + 'px';
    console.log('Reading size', size.value, 'Sepia', sepia.checked);
}

sepia.onchange = apply;
size.oninput = apply;
document.querySelector('button').onclick = () => {
    sepia.checked = false;
    size.value = 19;
    apply();
};
