import type { Room } from 'livekit-client';

export function connect(options: {
    url: string;
    token: string;
    microphone?: boolean;
    camera?: boolean;
}): Promise<Room>;
