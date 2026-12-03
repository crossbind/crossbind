import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
    AGENT_PROMPT, AGENT_PROMPT_PATH, SETUP_LINE, SETUP_LINE_TEMPLATE, SETUP_LINE_VALUES, SITE, SKILL_COMMAND,
} from '../src/data.js';
import {
    LANGUAGES, loadLanguages, localizePage, translate,
} from '../src/i18n/index.js';
import { markdownPages } from '../src/llms/index.js';
import { RELEASE } from '../src/release.js';
import { findSitePage } from '../src/site-pages.js';

await loadLanguages();

test('the line a visitor pastes points at instructions the build writes', () => {
    assert.ok(SETUP_LINE.includes(`${SITE}${AGENT_PROMPT_PATH}`));
    assert.equal(markdownPages().find((page) => page.path === AGENT_PROMPT_PATH)?.markdown, AGENT_PROMPT);
});

// The agent setup window and the two pages that show the line show it in their language, which is the language the
// agent then answers in; the instructions stay English.
test('the line reads in each language, with the instructions\' address as written, wherever it is shown', () => {
    for (const { code } of LANGUAGES) {
        const line = translate(code, SETUP_LINE_TEMPLATE, SETUP_LINE_VALUES);
        assert.ok(line.includes(`${SITE}${AGENT_PROMPT_PATH}`), code);
        for (const path of ['/agent/', '/guide/quick-start/']) {
            const prompt = localizePage(code, findSitePage(path)).blocks.find((block) => block.file === 'prompt');
            assert.equal(prompt.code, line, `${code} ${path}`);
        }
    }
    assert.equal(translate('en', SETUP_LINE_TEMPLATE, SETUP_LINE_VALUES), SETUP_LINE);
});

// Beside the copy button on a phone, the window's line broke its address mid-word: https://crossbind.de|v/agent.
test('the window\'s line keeps its address whole where it fits, else wraps it after a slash, and on a phone has the copy button under it', () => {
    const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
    assert.match(read('../src/components/CommandChip.jsx'), /<div\s+className="command-chip"[\s\S]*<code[^>]*>\s*\{withAddresses\(command\)\}\s*<\/code>/);
    const css = read('../src/styles.css');
    assert.match(css, /\n\.command-chip-address \{\s*display: inline-block;\s*\}/);
    assert.match(css, /@media \(max-width: 520px\) \{\s*\.prompt-dialog \.command-chip \{\s*flex-direction: column;\s*\}\s*\.prompt-dialog \.command-chip > button \{\s*border-inline-start: 0 !important;\s*\}\s*\.command-chip-address \{\s*display: inline;\s*\}/);
});

test('the instructions install the skill, carry on from llms.txt without it, and verify a call', () => {
    assert.ok(AGENT_PROMPT.includes(SKILL_COMMAND));
    assert.ok(AGENT_PROMPT.includes(`${SITE}/llms.txt`));
    assert.match(AGENT_PROMPT, /verify at least one JavaScript-to-native call/);
    if (RELEASE.distTagSuffix) assert.ok(AGENT_PROMPT.includes(`npm \`${RELEASE.distTag}\` tag`));
});
