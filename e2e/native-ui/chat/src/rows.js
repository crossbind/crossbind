import ratios from './ratios.json' with { type: 'json' };

const DAY = 86400000;
const PHOTO_WIDTH = 252;
const PHOTO_MAX_HEIGHT = 336;
const WAVES = 16;
const BARS = 30;
const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;' };
const TICKS = '<svg class="ticks" viewBox="0 0 16 11"><path d="M1 6l3 3 6-8M6 9l1 .5 7-8.5"/></svg>';

const escape = (text) => text.replace(/[&<>]/g, (character) => ESCAPES[character]);
const two = (number) => String(number).padStart(2, '0');
const dayFormat = new Intl.DateTimeFormat('fr', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
const weekdayFormat = new Intl.DateTimeFormat('fr', { weekday: 'long', timeZone: 'UTC' });

// A few generic waveforms, which the voice notes share.
const waves = Array.from({ length: WAVES }, (_, seed) => Array.from({ length: BARS }, (__, bar) => {
    const height = 3 + Math.round(Math.abs(Math.sin((seed + 1) * (bar + 2) * 1.7)) * 17);
    return `M${bar * 5} ${12 - height / 2}h3v${height}h-3z`;
}).join(''));

export function dayName(day, today) {
    if (day === today) return 'Aujourd\'hui';
    if (day === today - 1) return 'Hier';
    return (today - day < 7 ? weekdayFormat : dayFormat).format(day * DAY);
}

function bodyOf(message) {
    if (message.type === 'photo' && Object.hasOwn(ratios, message.photo)) {
        const height = Math.round(Math.min(PHOTO_WIDTH * ratios[message.photo], PHOTO_MAX_HEIGHT));
        const image = `<img src="/photos/${message.photo}" alt="Photo" width="${PHOTO_WIDTH}" height="${height}" decoding="async">`;
        return message.text ? `${image}<p>${escape(message.text ?? '')}<i></i></p>` : image;
    }
    if (message.type === 'voice') {
        return `<svg class="play" viewBox="0 0 24 24"><path d="M6 4v16l14-8z"/></svg><svg class="wave" viewBox="0 0 150 24"><path d="${waves[message.id % WAVES]}"/></svg>`
            + `<small>${Math.floor(message.duration / 60)}:${two(message.duration % 60)}</small>`;
    }
    return `<p>${escape(message.text ?? '')}<i></i></p>`;
}

// The row of the message at `index`, under its day's name where the day changes.
export default function rowOf(chat, index) {
    const message = chat.at(index);
    const day = chat.dayOf(index);
    const isNewDay = index === 0 || chat.dayOf(index - 1) !== day;
    const isFirst = isNewDay || chat.at(index - 1).author !== message.author;
    const isLast = index === chat.length - 1 || chat.at(index + 1).author !== message.author || chat.dayOf(index + 1) !== day;
    const time = new Date(chat.timeOf(message));
    const isMine = message.author === 'me';
    const classes = `row ${message.type} ${isMine ? 'mine' : 'theirs'}${isFirst ? ' first' : ''}${isLast ? ' last' : ''}${message.type === 'photo' && !message.text ? ' bare' : ''}`;
    return `${isNewDay ? `<div class="day"><span>${dayName(day, chat.today())}</span></div>` : ''}<div class="${classes}"><div class="bubble">${bodyOf(message)}`
        + `<time>${two(time.getUTCHours())}:${two(time.getUTCMinutes())}${isMine ? TICKS : ''}</time></div></div>`;
}
