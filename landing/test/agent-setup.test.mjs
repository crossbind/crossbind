import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
    AGENT_PROMPT, AGENT_PROMPT_PATH, CREATE_COMMAND, SETUP_LINE, SETUP_LINE_TEMPLATE, SETUP_LINE_VALUES, SITE, SKILL_COMMAND,
} from '../src/data.js';
import {
    LANGUAGES, loadLanguages, localizePage, translate,
} from '../src/i18n/index.js';
import { markdownPages } from '../src/llms/index.js';
import { RELEASE } from '../src/release.js';
import { findSitePage } from '../src/site-pages.js';

await loadLanguages();

test('the line a visitor pastes points at instructions the build writes', () => {
    assert.equal(SETUP_LINE, 'Read and follow https://crossbind.dev/setup.md');
    assert.equal(markdownPages().find((page) => page.path === '/agent/prompt.md')?.markdown, AGENT_PROMPT);
    assert.equal(markdownPages().find((page) => page.path === AGENT_PROMPT_PATH)?.markdown, AGENT_PROMPT);
});

// The hero and the two pages that show the line show it in their language, which is the language the
// agent then answers in; the instructions stay English.
test('the line reads in each language, with the instructions\' address as written, wherever it is shown', () => {
    for (const { code } of LANGUAGES) {
        const line = translate(code, SETUP_LINE_TEMPLATE, SETUP_LINE_VALUES);
        assert.equal(line.split(`${SITE}${AGENT_PROMPT_PATH}`).length, 2, code);
        for (const path of ['/agent/', '/guide/quick-start/']) {
            const prompt = localizePage(code, findSitePage(path)).blocks.find((block) => block.file === 'prompt');
            assert.equal(prompt.code, line, `${code} ${path}`);
        }
    }
    assert.equal(translate('en', SETUP_LINE_TEMPLATE, SETUP_LINE_VALUES), SETUP_LINE);
});

test('setup covers both project paths and asks before a global install', () => {
    assert.match(AGENT_PROMPT, /ask for permission before installing it globally/);
    assert.ok(AGENT_PROMPT.includes(CREATE_COMMAND));
    assert.match(AGENT_PROMPT, /integrate in place/);
    assert.match(AGENT_PROMPT, /If native integration was requested/);
    assert.ok(AGENT_PROMPT.includes(SKILL_COMMAND));
    assert.ok(AGENT_PROMPT.includes(`${SITE}/llms.txt`));
    assert.match(AGENT_PROMPT, /verify at least one JavaScript-to-native call/);
    if (RELEASE.distTagSuffix) assert.ok(AGENT_PROMPT.includes(`npm \`${RELEASE.distTag}\` tag`));
});
