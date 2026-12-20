// The apps a new one can start from: each whole, small and worth changing. The first is an app made with no pick.
const takeFive = {
    'index.html': `<main>
  <small>Daily practice</small>
  <h1>Take five</h1>
  <p>Pause for five slow breaths.</p>
  <output>0 / 5</output>
  <button>Count a breath</button>
</main>`,
    'style.css': `body {
  margin: 0;
  min-height: 100svh;
  display: grid;
  place-items: center;
  background: #eff4e6;
  color: #143d34;
  font: 18px system-ui;
}
main { padding: 2rem; text-align: center; }
small { letter-spacing: .04em; }
h1 { margin: .5rem; font-size: 3rem; }
output { display: block; margin: 2rem; font-size: 4rem; }
button {
  padding: 1rem 2rem;
  border: 0;
  border-radius: 2rem;
  background: #143d34;
  color: white;
  font: inherit;
}`,
    'main.js': `const output = document.querySelector('output');
const button = document.querySelector('button');
let breaths = cbStore.get('breaths') || 0;

function show() {
  output.value = breaths + ' / 5';
  button.textContent = breaths === 5 ? 'Start again' : 'Count a breath';
}

button.onclick = () => {
  breaths = (breaths + 1) % 6;
  cbStore.set('breaths', breaths);
  show();
};

show();`,
};

const readingLog = {
    'index.html': `<main>
  <h1>Reading log</h1>
  <p id="total"></p>
  <ul id="books"></ul>
  <form>
    <input name="title" placeholder="Book title" aria-label="Book title" maxlength="60" required>
    <input name="pages" type="number" min="1" max="5000" placeholder="Pages" aria-label="Pages" required>
    <button>Add a book</button>
  </form>
</main>`,
    'style.css': `body { margin: 0; background: #1d1b2e; color: #f3eee3; font: 16px system-ui; }
main { padding: 56px 20px 24px; }
h1 { margin: 0; font-size: 30px; }
p { margin: 6px 0 24px; color: #b9b2cc; }
ul { margin: 0; padding: 0; list-style: none; }
li { margin-bottom: 12px; padding: 16px; border-radius: 16px; background: #2a2742; }
li div { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
li small { color: #b9b2cc; }
progress { width: 100%; height: 6px; margin-top: 12px; accent-color: #f0b35a; }
form { display: grid; grid-template-columns: 1fr 92px; gap: 10px; margin-top: 24px; }
input { min-width: 0; padding: 14px; border: 1px solid #4a4570; border-radius: 14px; background: none; color: inherit; font: inherit; }
button { padding: 10px 16px; border: 0; border-radius: 14px; background: #f0b35a; color: #1d1b2e; font: 600 16px system-ui; }
form button { grid-column: 1 / -1; padding: 15px; }`,
    'main.js': `const list = document.querySelector('#books');
const total = document.querySelector('#total');
let books = cbStore.get('books') || [
  { title: 'The Left Hand of Darkness', read: 212, pages: 304 },
  { title: 'Invisible Cities', read: 148, pages: 165 },
];

function row(book) {
  const item = document.createElement('li');
  const line = document.createElement('div');
  const name = document.createElement('span');
  const more = document.createElement('button');
  const place = document.createElement('small');
  const bar = document.createElement('progress');
  name.textContent = book.title;
  more.textContent = '+10';
  more.setAttribute('aria-label', 'Ten more pages of ' + book.title);
  more.onclick = () => save(books.map((b) => (b === book ? { ...b, read: Math.min(b.pages, b.read + 10) } : b)));
  place.textContent = 'p. ' + book.read + ' of ' + book.pages;
  bar.max = book.pages;
  bar.value = book.read;
  line.append(name, more);
  item.append(line, place, bar);
  return item;
}

function save(next) {
  books = next;
  cbStore.set('books', books);
  show();
}

function show() {
  list.replaceChildren(...books.map(row));
  total.textContent = books.reduce((sum, b) => sum + b.read, 0) + ' pages read';
}

document.querySelector('form').onsubmit = (event) => {
  event.preventDefault();
  const { title, pages } = event.target.elements;
  save([...books, { title: title.value, read: 0, pages: Number(pages.value) }]);
  event.target.reset();
};

show();`,
};

const tipSplit = {
    'index.html': `<main>
  <label>Bill <input id="bill" type="number" inputmode="decimal" min="0" step="0.01" value="84"></label>
  <div id="tips">
    <button data-tip="10">10%</button>
    <button data-tip="15">15%</button>
    <button data-tip="20">20%</button>
  </div>
  <div id="people">
    <span>People</span>
    <button aria-label="One fewer" data-step="-1">−</button>
    <output id="count"></output>
    <button aria-label="One more" data-step="1">+</button>
  </div>
  <section>
    <p>Each pays</p>
    <output id="each"></output>
  </section>
</main>`,
    'style.css': `body { margin: 0; background: #fff7ef; color: #3a1d0f; font: 17px system-ui; }
main { padding: 56px 22px; }
label { color: #8a5a42; }
input { display: block; width: 100%; box-sizing: border-box; margin: 4px 0 22px; padding: 0; border: 0; background: none; color: #3a1d0f; font: 700 52px system-ui; }
button { border: 0; border-radius: 12px; background: #f6e3d3; color: inherit; font: inherit; }
#tips { display: flex; gap: 8px; }
#tips button { flex: 1; padding: 14px 0; }
#tips [aria-pressed=true] { background: #b83a08; color: white; font-weight: 700; }
#people { display: flex; align-items: center; gap: 14px; margin: 26px 0; }
#people span { flex: 1; }
#people button { width: 44px; height: 44px; font-size: 22px; }
section { padding: 22px; border-radius: 20px; background: #3a1d0f; color: white; }
section p { margin: 0; color: #e2c9ba; }
#each { font-size: 44px; font-weight: 700; }`,
    'main.js': `const $ = (selector) => document.querySelector(selector);
let tip = cbStore.get('tip') || 15;
let people = cbStore.get('people') || 3;

function show() {
  const total = Number($('#bill').value) * (1 + tip / 100);
  $('#count').value = people;
  $('#each').value = '$' + (total / people).toFixed(2);
  document.querySelectorAll('[data-tip]').forEach((button) => {
    button.setAttribute('aria-pressed', String(Number(button.dataset.tip) === tip));
  });
}

$('#bill').oninput = show;
$('#tips').onclick = (event) => {
  if (!event.target.dataset.tip) return;
  tip = Number(event.target.dataset.tip);
  cbStore.set('tip', tip);
  show();
};
$('#people').onclick = (event) => {
  if (!event.target.dataset.step) return;
  people = Math.max(1, people + Number(event.target.dataset.step));
  cbStore.set('people', people);
  show();
};

show();`,
};

export const starters = Object.freeze({ 'take-five': takeFive, 'reading-log': readingLog, 'tip-split': tipSplit });
export const starter = takeFive;
