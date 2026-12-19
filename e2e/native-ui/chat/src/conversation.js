// The stored messages, then the ones that arrive. Times are wall-clock times the file writes with a Z, so they are read
// with UTC getters, and whole days move so that the file's last day is yesterday.
const DAY = 86400000;
const FIRST_LIVE_ID = 100001;

export default function conversation(stored) {
    if (!stored.some(({ author, type }) => author === 'them' && type === 'text')) {
        throw new Error('The chat fixture needs incoming messages for the live stream');
    }
    const live = [];
    const wallClock = () => Date.now() - new Date().getTimezoneOffset() * 60000;
    const shift = (Math.floor(wallClock() / DAY) - 1) * DAY - Math.floor(Date.parse(stored.at(-1).timestamp) / DAY) * DAY;
    let nextIncoming = 0;

    const at = (index) => (index < stored.length ? stored[index] : live[index - stored.length]);
    const timeOf = (message) => message.time ?? Date.parse(message.timestamp) + shift;
    const push = (author, text) => live.push({ id: FIRST_LIVE_ID + live.length, author, type: 'text', text, time: wallClock() });

    return {
        get length() { return stored.length + live.length; },
        at,
        timeOf,
        dayOf: (index) => Math.floor(timeOf(at(index)) / DAY),
        today: () => Math.floor(wallClock() / DAY),
        send: (text) => push('me', text),
        // The k-th arrival carries the k-th text the other one wrote, from the first again after the last.
        receive() {
            let message;
            do {
                message = stored[nextIncoming];
                nextIncoming = (nextIncoming + 1) % stored.length;
            } while (message.author !== 'them' || message.type !== 'text');
            push('them', message.text);
        },
    };
}
