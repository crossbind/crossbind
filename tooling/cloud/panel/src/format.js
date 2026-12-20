import { now } from './clock.js';
import { words } from './words.js';

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const UNITS = [['year', 365 * 24 * 60 * MINUTE], ['month', 30 * 24 * 60 * MINUTE], ['day', 24 * 60 * MINUTE], ['hour', 60 * MINUTE], ['minute', MINUTE]];
const relative = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

export function ago(at, from = now()) {
    const past = from - at;
    const unit = UNITS.find(([, ms]) => past >= ms);
    if (!unit) return words.time.now;
    const [name, ms] = unit;
    return relative.format(-Math.floor(past / ms), name);
}

// What is left of a link's time, the started minute with it, less the second an answer may take; nothing once it ended.
export function left(ms) {
    if (ms <= 0) return '';
    return ms >= MINUTE ? words.time.moreMinutes(Math.ceil((ms - SECOND) / MINUTE)) : words.time.moreSeconds(Math.ceil(ms / SECOND));
}

// When a month of the server's, which counts in UTC, ends: the first moment of the next.
export function monthEnds(at) {
    const date = new Date(at);
    return Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1);
}

export function lasted(ms) {
    const seconds = Math.max(1, Math.round(ms / SECOND));
    if (seconds < 60) return words.time.seconds(seconds);
    return words.time.minutes(Math.floor(seconds / 60), String(seconds % 60).padStart(2, '0'));
}
