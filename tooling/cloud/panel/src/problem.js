import { appSource } from '../../../signing-kit/shared/app-source.js';

const linesIn = (text) => text.split('\n').length;

// Where in the app's files a line of its document is, or null: signing-kit/shared/app-source.js puts the three in one, its last line
// holding the page and, after the page, its script.
export function placeOf(files, line) {
    const page = linesIn(appSource({ ...files, 'index.html': '', 'main.js': '' }));
    const script = page + linesIn(files['index.html']) - 1;
    const within = (file, first) => line >= first && line < first + linesIn(files[file]) && { file, line: line - first + 1 };
    return within('main.js', script) || within('index.html', page) || null;
}
