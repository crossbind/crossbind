import { CHANNEL_LABEL, formatPublishedAt } from '../changelog/format.js';
import { DEFAULT_LANGUAGE, translate } from '../i18n/index.js';

// The pages' inline syntax (`code`, **bold**, [label](href)) is already Markdown; only link targets
// are rewritten, through the resolver the caller passes in.
const LINK_TARGET = /\]\(([^)\s]+)\)/g;

const FENCE_LANGUAGES = [
    [/\.[mc]?js$/, 'js'],
    [/\.jsx$/, 'jsx'],
    [/\.tsx$/, 'tsx'],
    [/\.ts$/, 'ts'],
    [/\.(?:h|hpp|cpp|cc)$/, 'cpp'],
    [/\.rs$/, 'rust'],
    [/\.swift$/, 'swift'],
    [/\.java$/, 'java'],
    [/\.go$/, 'go'],
    [/\.html$/, 'html'],
    [/\.json$/, 'json'],
    [/\.md$/, 'md'],
    [/\.toml$/, 'toml'],
    [/\.ya?ml$/, 'yaml'],
];

const MIN_FENCE = 3;

export function fenceLanguage(file = '') {
    if (file === 'shell') return 'sh';
    const match = FENCE_LANGUAGES.find(([pattern]) => pattern.test(file));
    return match ? match[1] : 'text';
}

const links = (text, resolveLink) => String(text).replace(LINK_TARGET, (_, href) => `](${resolveLink(href)})`);

const codeLabel = (file) => {
    if (!file || file === 'shell') return '';
    return file === 'prompt' ? 'Prompt:\n\n' : `\`${file}\`:\n\n`;
};

function fence(code, file) {
    const longestRun = Math.max(0, ...[...code.matchAll(/`+/g)].map((run) => run[0].length));
    const ticks = '`'.repeat(Math.max(MIN_FENCE, longestRun + 1));
    return `${codeLabel(file)}${ticks}${fenceLanguage(file)}\n${code}\n${ticks}`;
}

// Backslash first, in the same pass as the pipe: escaping the pipe alone turns a cell's own
// `\|` into `\\|`, which renders as a backslash and then splits the row at the bare pipe.
const cell = (text, resolveLink) => links(text, resolveLink).replace(/[\\|]/g, '\\$&').replace(/\s*\n\s*/g, ' ');

function table({ head, rows }, resolveLink) {
    const line = (cells) => `| ${cells.map((text) => cell(text, resolveLink)).join(' | ')} |`;
    return [line(head), `| ${head.map(() => '---').join(' | ')} |`, ...rows.map(line)].join('\n');
}

// A comparison's marks read as words. With `isByTool`, each tool has a row.
const MARKS = { yes: 'Yes', no: 'No' };
function versus({ tools, rows, isByTool }, resolveLink, lang) {
    const shown = (value) => {
        if (typeof value === 'string') return value;
        const mark = translate(lang, MARKS[value.mark]);
        return value.text ? `${mark} (${value.text})` : mark;
    };
    const lines = rows.map(({ label, cells }) => [label, ...cells.map(shown)]);
    if (!isByTool) return table({ head: ['', ...tools], rows: lines }, resolveLink);
    return table({ head: [translate(lang, 'Tool'), ...lines.map(([label]) => label)], rows: tools.map((tool, index) => [tool, ...lines.map((line) => line[index + 1])]) }, resolveLink);
}

function entries({ items }, resolveLink, lang) {
    return items.map(({ name, type, text, default: fallback }) => [
        `- ${links(name, resolveLink)}${type ? ` (\`${type}\`)` : ''}: ${links(text, resolveLink)}`,
        ...(fallback ? [`  ${translate(lang, 'Default')}: ${links(fallback, resolveLink)}`] : []),
    ].join('\n')).join('\n');
}

const list = (items, ordered, resolveLink) => items
    .map((item, i) => `${ordered ? `${i + 1}.` : '-'} ${links(item, resolveLink)}`)
    .join('\n');

function callout({ tone, title, text }, resolveLink, lang) {
    const label = title || translate(lang, tone === 'warn' ? 'Watch out' : 'Note');
    return `> **${label}:** ${links(text, resolveLink)}`;
}

// As the page's ReleaseMeta says it, in the twin's language.
function release({ channel, prerelease, publishedAt, npmUrl, githubReleaseUrl }, lang) {
    const name = CHANNEL_LABEL[channel] ? translate(lang, CHANNEL_LABEL[channel]) : channel;
    const label = prerelease ? translate(lang, '{channel} · prerelease', { channel: name }) : name;
    const published = translate(lang, 'Published {date}', { date: formatPublishedAt(publishedAt, lang) });
    return `${label} · ${published} · [npm](${npmUrl}) · [GitHub Release](${githubReleaseUrl})`;
}

// The same example against the library's own headers with no C++, or why that cannot work.
function directExample(item, resolveLink, lang) {
    const heading = `#### ${translate(lang, 'JavaScript only')}`;
    if (item.direct.impossible) return [heading, `${translate(lang, 'Not possible from JavaScript alone')}: ${links(item.direct.impossible, resolveLink)}`];
    return [heading, links(item.direct.note, resolveLink), fence(item.direct.usage, 'main.js'), fence(item.direct.expected.join('\n'), 'output')];
}

// A usage example: what it shows, the header, the JavaScript and the lines it prints when it runs.
function example({ example: item, direct }, resolveLink, lang) {
    return [
        `### ${item.title}`,
        links(item.summary, resolveLink),
        fence(item.nativeSource, `src/native/${item.native}`),
        fence(item.usage, 'main.js'),
        fence(item.expected.join('\n'), 'output'),
        ...(direct && item.direct ? directExample(item, resolveLink, lang) : []),
    ].join('\n\n');
}

const RENDERERS = {
    h2: (block) => `## ${block.text}`,
    h3: (block) => `### ${block.text}`,
    p: (block, resolveLink) => links(block.text, resolveLink),
    ul: (block, resolveLink) => list(block.items, false, resolveLink),
    ol: (block, resolveLink) => list(block.items, true, resolveLink),
    code: (block) => fence(block.code, block.file),
    callout,
    table,
    versus,
    entries,
    release: (block, resolveLink, lang) => release(block.release, lang),
    example,
    // Nor columns: one side follows the other.
    sides: (block, resolveLink, lang) => block.sides.map((blocks) => renderBlocks(blocks, resolveLink, lang)).join('\n\n'),
    // Markdown has no tabs: each panel becomes a heading of its own.
    tabs: (block, resolveLink, lang) => block.tabs.map((tab) => `#### ${tab.label}\n\n${renderBlocks(tab.blocks, resolveLink, lang)}`).join('\n\n'),
    // Nor anything folded: a closed section is written out under its heading.
    details: (block, resolveLink, lang) => `### ${block.summary}\n\n${renderBlocks(block.blocks, resolveLink, lang)}`,
};

// llms-full.txt is one document: a page's H1 becomes a prefixed H2 and every heading under it
// moves down a level. Fenced code is left alone, so a `# comment` in a shell block survives.
export function shiftHeadings(markdown, title) {
    let fenced = false;
    let untitled = true;
    return markdown.split('\n').map((line) => {
        if (/^(?:`{3,}|~{3,})/.test(line)) fenced = !fenced;
        if (fenced || !/^#{1,5} /.test(line)) return line;
        if (untitled && line.startsWith('# ')) {
            untitled = false;
            return `## ${title}`;
        }
        return `#${line}`;
    }).join('\n');
}

// `lang` is the language the blocks are in: the renderer's own words (a callout's default title, a release's line)
// read in it.
export function renderBlocks(blocks, resolveLink = (href) => href, lang = DEFAULT_LANGUAGE) {
    return blocks
        .map((block) => RENDERERS[block.type]?.(block, resolveLink, lang) ?? '')
        .filter(Boolean)
        .join('\n\n');
}
