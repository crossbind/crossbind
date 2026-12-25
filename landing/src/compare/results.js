import DESKTOP_RUN from '../../../benchmarks/compare/results/desktop.json' with { type: 'json' };
import NODE_RUN from '../../../benchmarks/compare/results/node.json' with { type: 'json' };
import PHONES_RUN from '../../../benchmarks/compare/results/phones.json' with { type: 'json' };
import WEB_RUN from '../../../benchmarks/compare/results/web.json' with { type: 'json' };
import { formatPublishedAt } from '../changelog/format.js';
import { LANGUAGES, fill } from '../i18n/index.js';

// What benchmarks/compare/measure.mjs measured, as the pages show it. A value is a template, so a translation outlasts
// every new measurement, with its number written the language's way, in the fixed locale prerender and hydration share.
const LOCALES = Object.fromEntries(LANGUAGES.map(({ code, locale }) => [code, locale]));
const number = (value, digits = 0) => (lang) => new Intl.NumberFormat(LOCALES[lang], { maximumFractionDigits: digits, minimumFractionDigits: digits }).format(value);
const digitsOf = (value) => (value < 10 ? 1 : 0);

const MEGABYTE = 1e6;
const size = (bytes) => (bytes < MEGABYTE
    ? fill('{value} KB', { value: number(bytes / 1000) })
    : fill('{value} MB', { value: number(bytes / MEGABYTE, digitsOf(bytes / MEGABYTE)) }));
const milliseconds = (ms) => fill('{value} ms', { value: number(ms, digitsOf(ms)) });
const seconds = (ms) => fill('{value} s', { value: number(ms / 1000, 1) });
export const microseconds = (us) => fill('{value} µs', { value: number(us, digitsOf(us)) });
export const day = (iso) => (lang) => formatPublishedAt(iso, lang);

export const CALLS = 100_000;
const calls = number(CALLS);
// Each measured row: its label and the way its value reads.
const ROWS = {
    appSize: ['App size', size],
    memory: ['Memory', size],
    startup: ['Startup time', milliseconds],
    bundleSize: ['Bundle size', size],
    addonSize: ['Addon size', size],
    calls: [fill('{calls} calls', { calls }), milliseconds],
    ios: [fill('{calls} calls, iOS', { calls }), milliseconds],
    android: [fill('{calls} calls, Android', { calls }), milliseconds],
    build: ['Clean build time', seconds],
};
export const LABELS = Object.fromEntries(Object.entries(ROWS).map(([key, [label]]) => [key, label]));

const medianOf = (values) => values.toSorted((a, b) => a - b)[Math.floor(values.length / 2)];

function studyOf(name, { measuredAt, machine, versions, runs }) {
    const measure = (tool, key) => [runs[tool][key]].flat();
    const valueOf = (tool, key) => ROWS[key][1](medianOf(measure(tool, key)));
    return {
        name, measuredAt, versions,
        day: day(measuredAt),
        where: fill('on macOS with an {cpu}', { cpu: machine.cpu }),
        median: (tool, key) => medianOf(measure(tool, key)),
        valueOf,
        // The measured rows of a table: a value for each tool, under each measurement's label.
        rows: (tools, keys) => Object.fromEntries(keys.map((key) => [LABELS[key], tools.map((tool) => valueOf(tool, key))])),
    };
}
export const DESKTOP = studyOf('desktop', DESKTOP_RUN);
export const APP_ROWS = ['appSize', 'memory', 'startup', 'build'];
export const NODE = studyOf('node', NODE_RUN);
export const PHONES = studyOf('phones', PHONES_RUN);
export const WEB = studyOf('web', WEB_RUN);
