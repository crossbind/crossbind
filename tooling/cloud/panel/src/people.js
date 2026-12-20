import { words } from './words.js';

const { who } = words;

// Who made a version: an assistant wrote it for its person, a terminal sent it, or the person saved it here.
export function makerOf({ editor, via }) {
    if (via === 'chatgpt') return who.chatgpt;
    const name = editor === 'you' ? who.you : editor ?? who.gone;
    return via === 'cli' ? who.cli(name) : name;
}
