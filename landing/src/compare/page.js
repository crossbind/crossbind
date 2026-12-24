import { CREATE_COMMAND, ISSUES_URL, REPO_URL } from '../data.js';
import { fill } from '../i18n/index.js';
import { RELEASE } from '../release.js';

// The parts the comparisons share.
export const h2 = (id, text) => ({ type: 'h2', id, text });
export const h3 = (text) => ({ type: 'h3', text });
export const p = (text) => ({ type: 'p', text });
export const link = (text, href) => `[${text}](${href})`;
export const shell = (...lines) => ({ type: 'code', file: 'shell', code: lines.join('\n') });

// The commands that start a project from a template, whose name goes on a line of its own when it is long. Rust is an
// extension to add, and npx finds crossbind's command only once the project's packages are installed.
const SHORT_NAME = 16;
const create = (template) => `${CREATE_COMMAND} my-app ${template.length > SHORT_NAME ? '\\\n  ' : ''}${template}`;
export const newProject = (template) => shell(create(template));
export const newRustProject = (template) => shell(create(template), 'cd my-app', 'npm install', `npx crossbind add @crossbind/extension-rust${RELEASE.distTagSuffix}`);
export const newReactApp = shell(create('Desktop App'), 'cd my-app', 'npm install react react-dom', 'npm run dev:ios');

// What crossbind is, in the home page's words, which every comparison opens with.
export const CROSSBIND_IS = 'is the cross-platform toolchain for JavaScript. It builds and ships one codebase across web, mobile, desktop, server and CLI, and lets you use C++ and Rust without writing bindings.';

// A comparison at /compare/<name>/. A page about one tool takes the tool's name (idOf).
export const comparison = (name, { tool, updatedAt, ...page }) => ({
    kind: 'compare', slug: `compare-${name}`, section: 'Compare', path: `/compare/${name}`, href: `/compare/${name}/`, compare: { tool, updatedAt }, ...page,
});
const idOf = (tool) => tool.toLowerCase().replaceAll(' ', '-');
const titleOf = (tool) => fill('crossbind vs {tool}', { tool });

// A line for each tool: what it is, or when to pick it.
const lineOf = (tool, is) => fill('**{tool}** {is}', { tool, is }, ['is']);
export const tools = (lines) => ({ type: 'ul', items: Object.entries(lines).map(([tool, is]) => lineOf(tool, is)) });
export const aboutCrossbind = p(lineOf('crossbind', CROSSBIND_IS));

// A cell is a few words, or a mark that may have some beside it. A table has a column for each tool, crossbind's first,
// or, by tool, a row for each, whose name links the tool's own comparison.
export const YES = { mark: 'yes' };
export const NO = { mark: 'no' };
export const yes = (text) => ({ ...YES, text });
export const versus = (names, rows) => ({ type: 'versus', tools: names, rows: Object.entries(rows).map(([label, cells]) => ({ label, cells })) });
export const byTool = (table) => ({ ...table, isByTool: true, tools: table.tools.map((tool) => (tool === 'crossbind' ? tool : link(tool, `/compare/${idOf(tool)}/`))) });

// Two columns, one per tool, which a phone puts one under the other.
const sides = (...columns) => ({ type: 'sides', sides: columns });
const withTool = (tool) => h3(fill('With {tool}', { tool }));
export const inBoth = (tool, ours, theirs) => sides([withTool('crossbind'), ...ours], [withTool(tool), ...theirs]);
const picks = (reasons) => sides(...Object.entries(reasons).map(([tool, items]) => [h2(`pick-${idOf(tool)}`, fill('When to pick {tool}', { tool })), { type: 'ul', items }]));

// crossbind next to one other tool, in the order a reader asks: what each is, one table, when to pick which, then the
// same code in both. The small print says where it all comes from.
export const versusPage = (tool, { headTitle, description, lede, is, table, reasons, code, source, updatedAt }) => comparison(idOf(tool), {
    tool, updatedAt, title: titleOf(tool), headTitle, description, lede,
    blocks: [tools({ crossbind: CROSSBIND_IS, [tool]: is }), table, picks(reasons), ...code, source],
});

const small = (block) => ({ ...block, isSmall: true });
const correctionOf = (title) => `${ISSUES_URL}/new?title=${encodeURIComponent(`Correction: ${title}`)}`;

// The last line of a comparison, in small print: who measured, what, when and on what, and where the numbers, the other
// rows and a correction go. `study` is one of results.js, and `docs` the tool's documentation.
export const resultsOf = (study) => `${REPO_URL}/blob/main/benchmarks/compare/results/${study.name}.json`;
export const SCRIPTS = `${REPO_URL}/tree/main/benchmarks/compare`;
export const measured = ({ tool, docs, what, study, version, measuredTool = tool, note }) => small(p(fill(
    'We make crossbind. We built {what} with both and measured it on {day}, {where}: crossbind {crossbind} and {measuredTool} {version}. {note} The other rows come from [the {tool} documentation]({docs}). [Raw results]({results}). [Run it yourself]({scripts}). [Suggest a correction]({correction}).',
    { what, day: study.day, where: study.where, crossbind: study.versions.crossbind, measuredTool, version, note, tool, docs, results: resultsOf(study), scripts: SCRIPTS, correction: correctionOf(titleOf(tool)) },
    ['what', 'where', 'note'],
)));
// The same without a measurement, whose table rests on the tool's documentation alone.
export const documented = ({ tool, docs, day, note }) => small(p(fill(
    note ? 'We make crossbind. The {tool} column comes from [its documentation]({docs}), read on {day}. {note} [Suggest a correction]({correction}).'
        : 'We make crossbind. The {tool} column comes from [its documentation]({docs}), read on {day}. [Suggest a correction]({correction}).',
    { tool, docs, day, ...(note && { note }), correction: correctionOf(titleOf(tool)) },
    note ? ['note'] : [],
)));
// The same for a table of many tools.
export const sourced = ({ title, day, docs, note }) => small(p(fill(
    note ? 'We make crossbind. The other tools\' rows come from their own documentation, read on {day}: {docs}. {note} [Suggest a correction]({correction}).'
        : 'We make crossbind. The other tools\' rows come from their own documentation, read on {day}: {docs}. [Suggest a correction]({correction}).',
    { day, docs, ...(note && { note }), correction: correctionOf(title) },
    note ? ['note'] : [],
)));
