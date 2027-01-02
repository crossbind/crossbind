import fs from 'node:fs';

const read = (workflow) => fs.readFileSync(new URL(`../../../.github/workflows/${workflow}`, import.meta.url), 'utf8');

// Each list a workflow's `paths:` keys hold, as its text gives them, by the event it belongs to.
export function pathsByEvent(workflow) {
    const events = {};
    let event = null;
    let list = null;
    for (const line of read(workflow).split('\n')) {
        const item = /^\s+- '?([^']*)'?$/.exec(line);
        const key = /^ {4}(\w+):\s*$/.exec(line);
        if (key) event = key[1];
        if (/^\s+paths:\s*$/.test(line)) {
            list = [];
            events[event] = list;
        } else if (list && item) {
            list.push(item[1]);
        } else if (!/^\s*#/.test(line)) {
            list = null;
        }
    }
    return events;
}

const expression = (pattern) =>
    new RegExp(
        `^${pattern
            .split(/(\*\*\/|\*\*|\*)/)
            .map((part) => ({ '**/': '(?:.*/)?', '**': '.*', '*': '[^/]*' })[part] ?? part.replace(/[.+?^${}()|[\]\\]/g, '\\$&'))
            .join('')}$`,
    );

// GitHub reads a filter in order: a later pattern that matches, with `!` or without, takes the place of an earlier one.
export function pathFilter(patterns) {
    const rules = patterns.map((pattern) => ({ isOut: pattern.startsWith('!'), matches: expression(pattern.replace(/^!/, '')) }));
    return {
        starts: (file) => rules.findLast(({ matches }) => matches.test(file))?.isOut === false,
        leavesOut: (file) =>
            rules.some(({ isOut, matches }) => !isOut && matches.test(file)) && rules.findLast(({ matches }) => matches.test(file)).isOut,
    };
}
