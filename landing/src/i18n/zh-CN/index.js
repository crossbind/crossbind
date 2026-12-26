import agent from './agent.js';
import appUi from './app-ui/index.js';
import apps from './apps.js';
import changelog from './changelog.js';
import compare from './compare.js';
import releaseNotes from '../../../generated/changelog-zh-CN.js';
import examples from './examples.js';
import extensions from './extensions/index.js';
import guide, { sections } from './guide/index.js';
import reference from './reference/index.js';
import license from './license.js';
import packagePages from './package-pages.js';
import packages from './packages.js';
import playground from './playground.js';
import lab from './lab.js';
import playgroundPackages from '../../../../tooling/learn/src/i18n/zh-CN/playground-packages.js';
import playgroundService from '../../../../tooling/learn/src/i18n/zh-CN/playground-service.js';
import portFrame from './ports/frame.js';
import ports from './ports/index.js';
import portSummaries from './ports/summaries.js';
import privacy from './privacy.js';
import runner from '../../../../tooling/learn/src/i18n/zh-CN/runner.js';
import samples from '../../../../tooling/learn/src/i18n/zh-CN/samples.js';
import support from './support.js';
import terms from './terms.js';
import tutorial from '../../../../tooling/learn/src/i18n/zh-CN/tutorial/index.js';
import ui from './ui.js';

// Each page in Chinese (China) by its path, with its catalog; a page is listed once every string on it is in Chinese
// (China). A path ending in /* stands for that page and every page under it, which share the catalog: /packages/ and
// each package's.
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
        platforms: ['平台'],
        questions: '如何 怎样 怎么 哪些 哪个 什么',
        fillers: '我 要 可以 能 在 中 上 里 用 使用 的 和 有 是 支持 了 吗 请问',
        libraries: ['库', '函数库', '程序库'],
        errors: {
            'sharedarraybuffer is not defined': ['sharedarraybuffer 未定义', 'sharedarraybuffer未定义'],
            'undefined symbol': ['未定义的符号', '未定义符号'],
            'command not found': ['找不到命令', '命令未找到'],
            'unbound types': ['未绑定的类型', '未绑定类型'],
            'out of memory': ['内存不足', '内存不够'],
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
    // Each release's note in Chinese (China), by version: { translates, blocks } (scripts/site/prepare-site.mjs).
    releaseNotes,
};
