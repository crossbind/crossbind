export async function connect({ url, token, microphone = false, camera = false } = {}) {
    if (typeof url !== 'string' || !/^wss:\/\/[a-z0-9.-]+(?::\d+)?(?:\/[^\s]*)?$/i.test(url)
        || typeof token !== 'string' || !token) {
        throw new TypeError('LiveKit requires a WSS URL and participant token.');
    }
    if (typeof camera !== 'boolean' || typeof microphone !== 'boolean') {
        throw new TypeError('LiveKit requires boolean media options.');
    }
    const { Room } = await import('livekit-client');
    const room = new Room();
    try {
        await room.connect(url, token);
        if (microphone) await room.localParticipant.setMicrophoneEnabled(true);
        if (camera) await room.localParticipant.setCameraEnabled(true);
        return room;
    } catch (error) {
        await room.disconnect();
        throw error;
    }
}
