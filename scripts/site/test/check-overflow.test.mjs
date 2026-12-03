import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rightToLeft } from '../check-overflow.mjs';

test('--rtl lays an English page out from the right before its scripts run, and leaves a page that has a direction as it is', () => {
    assert.equal(rightToLeft('<!doctype html>\n<html lang="en">\n<head>'), '<!doctype html>\n<html lang="en" dir="rtl">\n<head>');
    assert.equal(rightToLeft('<html lang="ar" dir="rtl">'), '<html lang="ar" dir="rtl">');
});
