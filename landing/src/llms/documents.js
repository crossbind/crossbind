import { REPO_URL, SITE } from '../data.js';
import {
    DEFAULT_LANGUAGE, isTranslated, LANGUAGES, localizePage, localizePath, pathIn, separatorsOf, translate,
} from '../i18n/index.js';
import {
    BIN_TARGET, CATEGORY_LABELS, PORTS, publishedLibraryTargets, publishedTarget, TARGET_LABELS,
} from '../ports/catalog.js';
import { portHref } from '../ports/pages.js';
import { SITE_PAGES } from '../site-pages.js';
import { createLinkResolver } from './links.js';
import { renderBlocks } from './markdown.js';
import { twinPath } from './twin.js';

const TRANSLATED = LANGUAGES.map(({ code }) => code).filter((code) => code !== DEFAULT_LANGUAGE);

export const resolveLink = createLinkResolver({
    site: SITE,
    repoUrl: REPO_URL,
    pagePaths: SITE_PAGES.map((page) => page.path),
    languages: TRANSLATED,
});

export { twinPath };
export const twinUrl = (path) => `${SITE}${twinPath(path)}`;

const render = (blocks, lang) => renderBlocks(blocks, resolveLink, lang);

// A library's facts in a twin's language, in the words its page and the catalog use.
const categoryOf = (port, lang) => (CATEGORY_LABELS[port.category] ? translate(lang, CATEGORY_LABELS[port.category]) : port.category);
const npmCell = (port, lang) => (port.published ? `\`${port.npm}@${port.published}\`` : `\`${port.npm}\` (${translate(lang, 'Not published yet')})`);
const targetsCell = (port, lang) => {
    const targets = publishedLibraryTargets(port).map((target) => translate(lang, TARGET_LABELS[target.target]));
    return targets.length ? targets.join(separatorsOf(lang).list) : translate(lang, 'no published target yet');
};
const commandsCell = (port, lang) => {
    const bin = publishedTarget(port, BIN_TARGET);
    return bin ? `${port.binCommands.length} (\`${bin.package}\`)` : translate(lang, 'none');
};

// The port page's facts and its outbound links, which the block list does not carry.
function portFacts(page, lang) {
    const { port } = page;
    const t = (text) => translate(lang, text);
    return render([
        {
            type: 'ul',
            items: [
                `${t('Upstream source')}: ${port.name} ${port.nativeVersion} (${categoryOf(port, lang)})`,
                `npm: ${npmCell(port, lang)}`,
                `${t('License')}: [\`${port.license}\`](${port.licenseUrl})`,
                `${t('Published targets')}: ${targetsCell(port, lang)}`,
                `${t('WASI commands')}: ${commandsCell(port, lang)}`,
            ],
        },
        { type: 'p', text: page.links.map((link) => `[${link.label}](${link.href})`).join(' · ') },
    ], lang);
}

// The catalog itself; the HTML index renders it from the same data with its own layout.
function portsTable(lang) {
    const t = (text) => translate(lang, text);
    return render([{
        type: 'table',
        head: [t('Library'), t('Version'), t('Category'), t('License'), 'npm', t('Published targets'), t('WASI commands')],
        rows: PORTS.map((port) => [
            `[${port.name}](${localizePath(lang, portHref(port.family))})`,
            port.nativeVersion,
            categoryOf(port, lang),
            `\`${port.license}\``,
            npmCell(port, lang),
            targetsCell(port, lang),
            commandsCell(port, lang),
        ]),
    }], lang);
}

// A page's twin in `lang`: the page as it reads in the language, at its address in the language plus .md.
export function pageDocument(source, lang = DEFAULT_LANGUAGE) {
    const page = localizePage(lang, source);
    const address = pathIn(lang, page.path);
    const parts = [
        `# ${page.title}`,
        `> ${page.description}`,
        `Page: ${SITE}${pathIn(lang, page.href)}`,
        page.lede ? render([{ type: 'p', text: page.lede }], lang) : '',
        page.kind === 'port' ? portFacts(page, lang) : '',
        render(page.blocks, lang),
        page.kind === 'extensions' ? portsTable(lang) : '',
    ];
    return {
        title: page.title,
        description: page.description,
        path: twinPath(address),
        url: twinUrl(address),
        markdown: `${parts.filter(Boolean).join('\n\n')}\n`,
    };
}

export const siteDocuments = () => SITE_PAGES.map((page) => pageDocument(page));

// Every page's twin in each language it is translated into. Awaits loadLanguages().
export const translatedDocuments = () => TRANSLATED.flatMap((code) => SITE_PAGES
    .filter((page) => isTranslated(code, page.href))
    .map((page) => pageDocument(page, code)));
