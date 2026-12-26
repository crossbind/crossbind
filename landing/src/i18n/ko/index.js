import agent from './agent.js';
import appUi from './app-ui/index.js';
import apps from './apps.js';
import changelog from './changelog.js';
import compare from './compare.js';
import releaseNotes from '../../../generated/changelog-ko.js';
import examples from './examples.js';
import extensions from './extensions/index.js';
import guide, { sections } from './guide/index.js';
import reference from './reference/index.js';
import license from './license.js';
import packagePages from './package-pages.js';
import packages from './packages.js';
import playground from './playground.js';
import lab from './lab.js';
import playgroundPackages from '../../../../tooling/learn/src/i18n/ko/playground-packages.js';
import playgroundService from '../../../../tooling/learn/src/i18n/ko/playground-service.js';
import portFrame from './ports/frame.js';
import ports from './ports/index.js';
import portSummaries from './ports/summaries.js';
import privacy from './privacy.js';
import runner from '../../../../tooling/learn/src/i18n/ko/runner.js';
import samples from '../../../../tooling/learn/src/i18n/ko/samples.js';
import support from './support.js';
import terms from './terms.js';
import tutorial from '../../../../tooling/learn/src/i18n/ko/tutorial/index.js';
import ui from './ui.js';

// Each page in Korean by its path, with its catalog; a page is listed once every string on it is in Korean. A path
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
        platforms: ['플랫폼'],
        questions: '어떻게 무엇 어떤 방법 어디',
        fillers: '를 을 은 는 이 가 에 에서 와 과 로 으로 의 인가요 사용하나요 사용합니까 사용할 수 있나요 사용하는 사용하려면 하나요 지원하는 지원하나요 지원합니까 합니다 있습니까 해야',
        libraries: ['라이브러리'],
        errors: {
            'sharedarraybuffer is not defined': ['sharedarraybuffer가 정의되지 않았습니다'],
            'undefined symbol': ['정의되지 않은 심볼', '정의되지 않은 기호'],
            'command not found': ['명령을 찾을 수 없습니다', '명령어를 찾을 수 없습니다'],
            'unbound types': ['바인딩되지 않은 타입', '바인딩되지 않은 형식'],
            'out of memory': ['메모리 부족', '메모리가 부족합니다'],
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
    // Each release's note in Korean, by version: { translates, blocks } (scripts/site/prepare-site.mjs).
    releaseNotes,
};
