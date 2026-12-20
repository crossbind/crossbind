import '/crossbind.js';
import * as sdk from '@crossbind/extension-livekit/page';
import { action, el, report, start, value } from '../../ui/demo.js';

let room;
let generation = 0;
const media = new Map();

function attach(track) {
    if (!track || media.has(track)) return;
    const element = track.attach();
    media.set(track, element);
    el('tracks').append(element);
}

function detach(track) {
    const element = media.get(track);
    if (!element) return;
    track.detach(element);
    element.remove();
    media.delete(track);
}

function reset() {
    room = undefined;
    for (const track of media.keys()) detach(track);
    el('state').textContent = 'Disconnected';
    el('setup').hidden = false;
    el('call').hidden = true;
    el('microphone').checked = false;
    el('camera').checked = false;
    report('Room disconnected');
}

action('join', async () => {
    const attempt = generation;
    const connected = await sdk.connect({
        url: value('url'), token: value('token'),
        microphone: Boolean(el('microphone').checked), camera: Boolean(el('camera').checked),
    });
    if (generation !== attempt) return connected.disconnect();
    room = connected;
    el('token').value = '';
    el('setup').hidden = true;
    el('call').hidden = false;
    el('state').textContent = 'Connected';
    room.on('trackSubscribed', attach);
    room.on('trackUnsubscribed', detach);
    room.on('disconnected', () => {
        connected.off('trackSubscribed', attach);
        connected.off('trackUnsubscribed', detach);
        if (connected === room) reset();
    });
    for (const participant of room.remoteParticipants.values()) {
        for (const publication of participant.trackPublications.values()) attach(publication.track);
    }
    for (const publication of room.localParticipant.videoTrackPublications.values()) attach(publication.track);
    report('Joined room');
}, 'Check the WSS server, participant token and media permissions.');

action('audio', async () => {
    await room.startAudio();
    report('Playback enabled');
}, 'Could not start playback.');

action('leave', () => room.disconnect());

window.addEventListener('pagehide', () => {
    generation += 1;
    el('token').value = '';
    if (room) {
        const connected = room;
        reset();
        void connected.disconnect().catch(() => {});
    }
});

start({ url: import.meta.env.VITE_LIVEKIT_URL });
