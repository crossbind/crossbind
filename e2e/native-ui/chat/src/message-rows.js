import { dayName } from './rows.js';
import ratios from './ratios.json' with { type: 'json' };

export function messageRows(chat, from, to) {
    return Array.from({ length: to - from }, (_, i) => {
        const index = from + i;
        const message = chat.at(index);
        const date = chat.dayOf(index);
        const newDay = !index || date !== chat.dayOf(index - 1);
        const photo = message.type === 'photo' && Object.hasOwn(ratios, message.photo) ? message.photo : '';
        const voice = message.type === 'voice';
        const time = new Date(chat.timeOf(message)).toISOString().slice(11, 16);
        const day = newDay ? dayName(date, chat.today()) : '';
        const mine = message.author === 'me';
        const spoken = [day, mine ? 'Moi' : 'Camille', photo && 'Photo',
            voice ? 'Message vocal, ' + Math.floor(message.duration / 60) + ' min ' + message.duration % 60 + ' s'
                : message.text, time].filter(Boolean).join(', ');
        return {
            text: voice ? Math.floor(message.duration / 60) + ':' + String(message.duration % 60).padStart(2, '0') : message.text ?? '',
            photo, ratio: ratios[photo] ?? 0, voice, seed: message.id % 16, mine,
            day, time, spoken, index,
            first: newDay || message.author !== chat.at(index - 1).author,
        };
    });
}

// Only the last stored day has a stable relative label ("yesterday") across launches.
export function openingRows(chat) {
    const end = chat.length;
    let start = end - 1;
    while (start > 0 && end - start < 24 && chat.dayOf(start - 1) === chat.dayOf(end - 1)) start -= 1;
    return messageRows(chat, start, end);
}
