import agent from './agent.js';
import appUi from './app-ui/index.js';
import apps from './apps.js';
import changelog from './changelog.js';
import compare from './compare.js';
import releaseNotes from '../../../generated/changelog-ja.js';
import examples from './examples.js';
import extensions from './extensions/index.js';
import guide, { sections } from './guide/index.js';
import reference from './reference/index.js';
import license from './license.js';
import packagePages from './package-pages.js';
import packages from './packages.js';
import playground from './playground.js';
import lab from './lab.js';
import playgroundPackages from '../../../../tooling/learn/src/i18n/ja/playground-packages.js';
import playgroundService from '../../../../tooling/learn/src/i18n/ja/playground-service.js';
import portFrame from './ports/frame.js';
import ports from './ports/index.js';
import portSummaries from './ports/summaries.js';
import privacy from './privacy.js';
import runner from '../../../../tooling/learn/src/i18n/ja/runner.js';
import samples from '../../../../tooling/learn/src/i18n/ja/samples.js';
import support from './support.js';
import terms from './terms.js';
import tutorial from '../../../../tooling/learn/src/i18n/ja/tutorial/index.js';
import ui from './ui.js';

// Each page in Japanese by its path, with its catalog; a page is listed once every string on it is in Japanese. A path
// ending in /* stands for that page and every page under it, which share the catalog: /packages/ and each package's.
const pageCatalogs = {
    ...guide, ...reference, ...tutorial, '/playground/': playground, '/examples/*': examples, ...extensions,
    '/lab/': lab,
    '/extensions/': { ...extensions['/extensions/'], ...portFrame }, ...ports, '/changelog/': changelog, '/compare/*': compare, '/packages/*': packagePages,
    '/agent/': agent, '/support/': support, '/privacy/': privacy, '/terms/': terms, '/license/': license,
};

// test/i18n.test.mjs holds the strings and the lists together, and GLOSSARY.md holds the words. `messages` is every
// catalog in one: each page's, the frame's and the playground's controls (ui.js), what the packages say of themselves
// (packages.js for the extensions, playground-packages.js for the playground's), the playground samples' and the demo
// apps' titles (samples.js, apps.js), what the demo apps say (app-ui/) and what the playground service answers with
// (playground-service.js).
export default {
    search: {
        platforms: ['プラットフォーム'],
        questions: 'どうやって どう どれ どの 何 どこ 使い方 使うには 使用方法',
        fillers: '使います 使う 使えば 使用する 使用します すれば いい よい できます できる 対応している 対応しています 対応する サポートしている サポートしています です ます か は を が で に の と し たら',
        libraries: ['ライブラリー', 'ライブラリ'],
        errors: {
            'sharedarraybuffer is not defined': ['sharedarraybuffer が定義されていません', 'sharedarraybufferが定義されていません'],
            'undefined symbol': ['未定義のシンボル', '未定義の記号'],
            'command not found': ['コマンドが見つかりません', 'コマンドが見つからない'],
            'unbound types': ['バインドされていない型', '未バインドの型'],
            'out of memory': ['メモリ不足', 'メモリが不足しています'],
        },
    },
    pages: ['/', ...Object.keys(pageCatalogs)],
    messages: Object.assign({}, ...Object.values(pageCatalogs), packages, playgroundPackages, samples, apps, appUi, playgroundService, portSummaries, runner, ui),
    sections,
    ui,
    guide,
    pageCatalogs,
    packages,
    playgroundPackages,
    samples,
    apps,
    appUi,
    playgroundService,
    runner,
    portSummaries,
    // Each release's note in Japanese, by version: { translates, blocks } (scripts/site/prepare-site.mjs).
    releaseNotes,
};
