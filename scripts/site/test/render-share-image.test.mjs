import assert from 'node:assert/strict';
import path from 'node:path';
import { test } from 'node:test';
import { LANGUAGES } from '../../../landing/src/i18n/index.js';
import { argumentsOf } from '../render-share-image.mjs';

test('the share images drawn are the languages named, wherever --out stands, or every language when none is named', () => {
    const images = path.resolve('images');
    assert.deepEqual(argumentsOf(['zh-CN']), { codes: ['zh-CN'], outDir: undefined });
    assert.deepEqual(argumentsOf(['tr', 'zh-CN']), { codes: ['tr', 'zh-CN'], outDir: undefined });
    assert.deepEqual(argumentsOf(['--out', 'images', 'zh-CN']), { codes: ['zh-CN'], outDir: images });
    assert.deepEqual(argumentsOf(['zh-CN', '--out', 'images']), { codes: ['zh-CN'], outDir: images });
    assert.deepEqual(argumentsOf([]).codes.toSorted(), LANGUAGES.map(({ code }) => code).toSorted());
});
