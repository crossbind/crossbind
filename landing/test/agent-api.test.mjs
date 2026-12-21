import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { onRequest } from '../functions/_middleware.js';
import { discoveryFiles, libraryEntry } from '../src/agent-catalogs.js';
import { SITE } from '../src/data.js';
import { PLATFORMS } from '../src/extensions/registry.js';
import { searchGuide } from '../src/guide/search.js';
import { LANGUAGES, loadLanguages } from '../src/i18n/index.js';
import { resolveLink } from '../src/llms/documents.js';
import { PORTS } from '../src/ports/catalog.js';
import { LIBRARY_ROWS } from '../src/ports/pages.js';
import { RELEASE } from '../src/release.js';

await loadLanguages();
const files = new Map(Array.from(discoveryFiles(), ({ path, body }) => [path, body]));
const json = (path) => JSON.parse(files.get(path));
const assets = {
    async fetch(url) {
        assert.equal(url.search, '');
        if (!files.has(url.pathname)) return new Response('<html>', { headers: { 'Content-Type': 'text/html' } });
        return new Response(files.get(url.pathname), { headers: { 'Content-Type': 'application/json' } });
    },
};
function search(params, method = 'GET', ASSETS = assets) {
    const request = new Request(`${SITE}/.well-known/search?${new URLSearchParams(params)}`, { method });
    return onRequest({ request, env: { ASSETS }, next: () => assert.fail('search fell through to the static site') });
}

test('the HTML, ARD and API catalog lead to the installed skill and the actual GET operations', () => {
    const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
    const manifest = json('/.well-known/ai-catalog.json');
    assert.ok(manifest.specVersion && manifest.host.identifier);
    assert.equal(manifest.host.displayName, 'crossbind');
    const [skill, api] = manifest.entries;
    assert.equal(skill.type, 'application/agent-skills+gzip');
    assert.equal(skill.url, SITE + json('/.well-known/agent-skills/index.json').skills[0].url);
    for (const entry of manifest.entries) {
        assert.match(entry.identifier, /^urn:air:crossbind\.dev:/);
        assert.ok(entry.displayName);
        const url = new URL(entry.url);
        if (entry.type === 'application/mcp-server-card+json') continue;
        assert.equal(url.origin, SITE);
        assert.ok(files.has(url.pathname));
    }
    const [service] = json('/.well-known/api-catalog').linkset;
    assert.equal(service['service-desc'][0].href, api.url);
    const { paths } = json(new URL(api.url).pathname);
    assert.equal(paths['/libraries.json'].get.operationId, 'listLibraries');
    assert.equal(paths['/.well-known/search'].get.operationId, 'searchDocs');
    assert.ok(html.includes(`name="agent:endpoint" content="${SITE}/.well-known/search?q={query}"`));
    assert.ok(html.includes(`name="agent:documentation" content="${api.url}"`));
    assert.ok(readFileSync(new URL('../public/_headers', import.meta.url), 'utf8').includes('/.well-known/api-catalog\n  Content-Type: application/linkset+json'));
});

test('both catalogs lead to the same MCP card and keep OAuth metadata on the resource and issuer hosts', () => {
    const { entries } = json('/.well-known/ai-catalog.json');
    const cards = entries.filter((entry) => entry.type === 'application/mcp-server-card+json');
    assert.equal(cards.length, 1);
    const [card] = cards;
    assert.equal(card.identifier, 'urn:air:crossbind.dev:mcp:cloud');
    assert.equal(card.url, 'https://mcp.crossbind.dev/mcp/server-card');
    assert.ok(!('data' in card));
    const { linkset } = json('/.well-known/api-catalog');
    const mcp = linkset.find(({ anchor }) => anchor === 'https://mcp.crossbind.dev/mcp');
    assert.deepEqual(mcp['service-desc'], [{ href: card.url, type: card.type }]);
    assert.equal(mcp['service-doc'][0].href, SITE + '/guide/mcp/');
    assert.equal(mcp.describedby[0].href, 'https://mcp.crossbind.dev/.well-known/oauth-protected-resource/mcp');
    const auth = linkset.find(({ anchor }) => anchor === 'https://auth.crossbind.dev');
    assert.equal(auth['service-desc'][0].href, auth.anchor + '/.well-known/oauth-authorization-server');
});

test('libraries follow the release channel and the platform filter, including unpublished variants', () => {
    const { distTag, libraries } = json('/libraries.json');
    assert.equal(distTag, RELEASE.distTag);
    assert.equal(libraries.length, PORTS.length);
    for (const [i, library] of libraries.entries()) {
        assert.equal(library.family, LIBRARY_ROWS[i].id);
        assert.equal(library.documentation, SITE + LIBRARY_ROWS[i].href);
        assert.deepEqual(library.platforms, LIBRARY_ROWS[i].platforms);
        assert.deepEqual(library.targets.map((t) => t.version), PORTS[i].targets.map((t) => t.published).filter(Boolean));
    }
    const port = { ...PORTS[0], binCommands: ['tool'], targets: [{ target: 'standalone-wasi', package: 'tools', published: '1' }] };
    assert.deepEqual(libraryEntry(port).platforms, []);
    assert.deepEqual(libraryEntry(port).commands, ['tool']);
    port.targets[0].published = null;
    assert.deepEqual(libraryEntry(port).commands, []);
    assert.deepEqual(libraryEntry(port).targets, []);
});

test('every language returns the site search results in order, with absolute links and section anchors', async () => {
    for (const { code } of LANGUAGES) {
        const q = 'useWorker';
        const response = await search(code === 'en' ? { q } : { q, lang: code });
        assert.equal(response.status, 200);
        assert.match(response.headers.get('content-type'), /^text\/markdown/);
        const markdown = await response.text();
        assert.ok(markdown.startsWith('# Search results for: "useWorker"\n'));
        const expected = searchGuide(q, code).map(({ href }) => resolveLink(href));
        assert.ok(expected.some((url) => url.includes('#')), code);
        assert.deepEqual([...markdown.matchAll(/\]\((https:[^)]+)\)/g)].map((match) => match[1]), expected, code);
    }
    const head = await search({ q: 'OPFS' }, 'HEAD');
    assert.equal(head.status, 200);
    assert.equal(head.body, null);
    const localized = await search({ q: 'kurulum', lang: 'tr' });
    assert.match(await localized.text(), /https:\/\/crossbind\.dev\/tr\/guide\/.+\.md/);
});

test('empty results, untrusted input, unsupported methods and failed index reads', async () => {
    const noHits = await (await search({ q: 'unknownxyz\n![link](https://example.org)' })).text();
    assert.match(noHits, /No results\./);
    assert.ok(!noHits.includes('![link]'));
    for (const params of [{}, { q: ' ' }, { q: 'x'.repeat(257) }, { q: 'a', lang: '../en' }, { q: 'a', lang: 'xx' }]) {
        assert.equal((await search(params)).status, 400);
    }
    assert.equal((await search({ q: 'a' }, 'POST')).status, 405);
    const unavailable = { fetch: () => new Response(null, { status: 503 }) };
    assert.equal((await search({ q: 'a' }, 'GET', unavailable)).status, 503);
});

test('questions lead to the topic or published library, preserving technical punctuation and language', () => {
    for (const [query, href, lang = 'en'] of [
        ['How do I use OPFS?', '/guide/files/'],
        ['How do I use SQLite in React Native?', '/extensions/sqlite3/'],
        ['React Native ile SQLite nasıl kullanılır?', '/tr/extensions/sqlite3/', 'tr'],
        ['Which libraries support WASI?', '/extensions/#libraries'],
        ["WASI'yi hangi kütüphaneler destekliyor?", '/tr/extensions/#libraries', 'tr'],
        ["React Native'de SQLite nasıl kullanılır?", '/tr/extensions/sqlite3/', 'tr'],
        ['How do I use OPFS?', '/tr/guide/files/', 'tr'],
        ['Comment utiliser l’OPFS', '/fr/guide/files/', 'fr'],
        ['OPFSの使い方', '/ja/guide/files/', 'ja'],
        ['Next.js', '/guide/nextjs/'],
        ['C++', '/guide/cpp/'],
        ['2.0.0-beta.68', '/changelog/#2.0.0-beta.68'],
    ]) assert.equal(searchGuide(query, lang)[0]?.href, href, query);
    assert.deepEqual(searchGuide('OPFS nonexistentxyz'), []);
});

test('a platform question lists matching libraries and links to the filtered JSON', async () => {
    const expected = json('/libraries.json').libraries.filter((library) => library.platforms.includes('wasi'));
    for (const [lang, q] of [['en', 'Which libraries support WASI?'], ['tr', 'Hangi kütüphaneler WASI destekliyor?']]) {
        assert.equal(searchGuide(q, lang)[0].snippet, expected.map((library) => library.name).join(', '));
        const text = await (await search({ q, lang })).text();
        assert.ok(text.includes(`[JSON](${SITE}/libraries.json?platform=wasi)`), lang);
    }
});

// Natural questions and translated diagnostics, in the order of the site's language menu.
const queries = {
    en: [
        'How do I use OPFS?', 'How can I use SQLite in React Native?', 'Which libraries support WASI?',
        'Undefined symbol', 'Command not found', 'Unbound types', 'Out of memory',
        'SharedArrayBuffer is not defined',
    ],
    id: [
        'Bagaimana cara menggunakan OPFS?', 'Bagaimana saya bisa memakai SQLite di React Native?', 'Pustaka apa saja yang mendukung WASI?',
        'Simbol tidak terdefinisi', 'Perintah tidak ditemukan', 'Tipe yang belum terikat', 'Kehabisan memori',
        'SharedArrayBuffer tidak didefinisikan',
    ],
    de: [
        'Wie verwende ich OPFS?', 'Wie kann ich SQLite mit React Native nutzen?', 'Welche Bibliotheken unterstützen WASI?',
        'Undefiniertes Symbol', 'Befehl nicht gefunden', 'Ungebundene Typen', 'Nicht genügend Arbeitsspeicher',
        'SharedArrayBuffer ist nicht definiert',
    ],
    es: [
        '¿Cómo uso OPFS?', '¿Cómo puedo utilizar SQLite en React Native?', '¿Qué bibliotecas son compatibles con WASI?',
        'Símbolo no definido', 'Comando no encontrado', 'Tipos sin vincular', 'Memoria insuficiente',
        'SharedArrayBuffer no está definido',
    ],
    fr: [
        'Comment utiliser OPFS ?', 'Comment puis-je utiliser SQLite avec React Native ?', 'Quelles bibliothèques prennent en charge WASI ?',
        'Symbole non défini', 'Commande introuvable', 'Types non liés', 'Mémoire insuffisante',
        'SharedArrayBuffer n’est pas défini',
    ],
    it: [
        'Come si usa OPFS?', 'Come posso usare SQLite con React Native?', 'Quali librerie supportano WASI?',
        'Simbolo non definito', 'Comando non trovato', 'Tipi non associati', 'Memoria insufficiente',
        'SharedArrayBuffer non è definito',
    ],
    pl: [
        'Jak korzystać z OPFS?', 'Jak używać SQLite w React Native?', 'Które biblioteki obsługują WASI?',
        'Niezdefiniowany symbol', 'Nie znaleziono polecenia', 'Niepowiązane typy', 'Brak pamięci',
        'SharedArrayBuffer nie jest zdefiniowany',
    ],
    'pt-BR': [
        'Como usar OPFS?', 'Como posso usar o SQLite no React Native?', 'Quais bibliotecas oferecem suporte ao WASI?',
        'Símbolo indefinido', 'Comando não encontrado', 'Tipos não vinculados', 'Memória insuficiente',
        'SharedArrayBuffer não está definido',
    ],
    vi: [
        'Làm thế nào để sử dụng OPFS?', 'Cách dùng SQLite trong React Native?', 'Những thư viện nào hỗ trợ WASI?',
        'Ký hiệu không xác định', 'Không tìm thấy lệnh', 'Kiểu chưa được liên kết', 'Không đủ bộ nhớ',
        'SharedArrayBuffer chưa được định nghĩa',
    ],
    tr: [
        'OPFS nasıl kullanılır?', 'React Native ile SQLite nasıl kullanabilirim?', 'Hangi kütüphaneler WASI destekliyor?',
        'Tanımsız sembol', 'Komut bulunamadı', 'Bağlanmamış türler', 'Bellek yetersiz',
        'SharedArrayBuffer tanımlı değil',
    ],
    ru: [
        'Как использовать OPFS?', 'Как мне подключить SQLite в React Native?', 'Какие библиотеки поддерживают WASI?',
        'Неопределённый символ', 'Команда не найдена', 'Несвязанные типы', 'Недостаточно памяти',
        'SharedArrayBuffer не определён',
    ],
    ar: [
        'كيف أستخدم OPFS؟', 'كيف يمكنني استخدام SQLite مع React Native؟', 'ما المكتبات التي تدعم WASI؟',
        'رمز غير معرّف', 'لم يتم العثور على الأمر', 'أنواع غير مرتبطة', 'نفدت الذاكرة',
        'SharedArrayBuffer غير معرّف',
    ],
    ko: [
        'OPFS를 어떻게 사용하나요?', 'React Native에서 SQLite를 사용하는 방법은 무엇인가요?', 'WASI를 지원하는 라이브러리는 무엇인가요?',
        '정의되지 않은 심볼', '명령을 찾을 수 없습니다', '바인딩되지 않은 타입', '메모리 부족',
        'SharedArrayBuffer가 정의되지 않았습니다',
    ],
    ja: [
        'OPFSはどうやって使いますか？', 'React NativeでSQLiteを使用するにはどうすればいいですか？', 'WASIに対応しているライブラリはどれですか？',
        '未定義のシンボル', 'コマンドが見つかりません', 'バインドされていない型', 'メモリ不足',
        'SharedArrayBuffer が定義されていません',
    ],
    'zh-CN': [
        '如何使用 OPFS？', '怎样在React Native中使用SQLite？', '哪些库支持WASI？',
        '未定义的符号', '找不到命令', '未绑定的类型', '内存不足',
        'SharedArrayBuffer 未定义',
    ],
    'zh-TW': [
        '如何使用OPFS？', '我要怎麼在 React Native 中使用 SQLite？', '哪些函式庫支援 WASI？',
        '未定義的符號', '找不到指令', '未繫結的型別', '記憶體不足',
        'SharedArrayBuffer 未定義',
    ],
};

test('every site language has search examples', () => {
    assert.deepEqual(Object.keys(queries).sort(), LANGUAGES.map(({ code }) => code).sort());
});

for (const { code } of LANGUAGES) {
    test(`questions and errors in ${code} find the same localized answers in the browser and on Pages`, async () => {
        const [files, sqlite, libraries, symbol, command, types, memory, shared] = queries[code];
        const prefix = code === 'en' ? '' : `/${code}`;
        for (const [q, path] of [
            [files, '/guide/files/'],
            [sqlite, '/extensions/sqlite3/'],
            [libraries, '/extensions/#libraries'],
            [`${symbol}: sqlite3_open`, '/guide/troubleshooting/#build'],
            [`emcc: ${command}`, '/guide/troubleshooting/#diagnostics'],
            [`BindingError: ${types}`, '/guide/troubleshooting/#binding'],
            [`RuntimeError: ${memory}`, '/guide/troubleshooting/#runtime'],
            [shared, '/guide/troubleshooting/#runtime'],
            ['OPFS is only available inside a Worker scope', '/guide/troubleshooting/#runtime'],
        ]) {
            const [hit] = searchGuide(q, code);
            assert.equal(hit?.href, prefix + path, q);
            const first = (await (await search({ q, lang: code })).text()).split('\n')[2];
            assert.ok(first.includes(resolveLink(hit.href)), first);
            if (q === libraries) assert.ok(first.includes('/libraries.json?platform=wasi'), first);
            if (q.includes('sqlite3_open')) assert.ok(hit.snippet.includes('crossbind add'), hit.snippet);
        }
    });
}

test('the search function reuses public indexes, expires them and keeps at most two languages', async (t) => {
    let now = 0;
    t.mock.method(Date, 'now', () => now);
    const reads = [];
    const binding = { fetch(url) { reads.push(url.pathname); return assets.fetch(url); } };
    const run = (lang, q) => search({ lang, q }, 'GET', binding);
    assert.match(await (await run('en', 'OPFS')).text(), /Files/);
    assert.match(await (await run('en', 'SQLite')).text(), /SQLite/);
    assert.equal(reads.length, 1);
    await run('tr', 'kurulum');
    await run('de', 'SQLite');
    await run('en', 'OPFS');
    assert.equal(reads.length, 4);
    now += 61_000;
    await run('en', 'OPFS');
    assert.equal(reads.length, 5);
    assert.equal((await run('xx', 'OPFS')).status, 400);
    assert.equal((await run('xx', 'OPFS')).status, 400);
    assert.equal(reads.length, 7);
});

test('pasted errors find the relevant troubleshooting section and show the surrounding fix', async () => {
    for (const [q, section, excerpt] of [
        ['wasm-ld: error: undefined symbol: sqlite3_open', 'build', 'missing library'],
        ['SharedArrayBuffer is not defined', 'runtime', 'COOP/COEP'],
        ['OPFS is only available inside a Worker scope', 'runtime', 'useWorker'],
        ['Could not find emcc', 'diagnostics', 'missing tool'],
    ]) {
        const [hit] = searchGuide(q);
        assert.equal(hit?.href, `/guide/troubleshooting/#${section}`, q);
        assert.ok(hit.snippet.length <= 200, q);
        assert.ok(hit.snippet.includes(excerpt), hit.snippet);
        const first = (await (await search({ q })).text()).split('\n')[2];
        assert.ok(first.includes(resolveLink(hit.href)) && first.includes(excerpt), first);
    }
});

test('filtering by platform uses published variants, requires every requested platform and leaves the full catalog static', async () => {
    const get = (query, method = 'GET') => onRequest({
        request: new Request(`${SITE}/libraries.json${query}`, { method }), env: { ASSETS: assets },
        next: () => new Response('static catalog'),
    });
    assert.equal(await (await get('')).text(), 'static catalog');
    const catalog = json('/libraries.json');
    const [parameter] = json('/openapi.json').paths['/libraries.json'].get.parameters;
    assert.equal(parameter.name, 'platform');
    assert.deepEqual(parameter.schema.items.enum, PLATFORMS.map(({ id }) => id));
    for (const ids of [...PLATFORMS.map(({ id }) => [id]), ['ios', 'android']]) {
        const res = await get('?' + ids.map((id) => `platform=${id}`).join('&'));
        assert.equal(res.status, 200);
        assert.deepEqual(await res.json(), { ...catalog, libraries: catalog.libraries.filter((lib) => ids.every((id) => lib.platforms.includes(id))) });
    }
    assert.equal((await get('?platform=wasi', 'HEAD')).body, null);
    assert.equal((await get('?platform=wasi', 'POST')).status, 405);
    for (const bad of ['', 'unknown', '../wasi', 'wasi&platform=unknown']) {
        assert.equal((await get(`?platform=${bad}`)).status, 400);
    }
});
