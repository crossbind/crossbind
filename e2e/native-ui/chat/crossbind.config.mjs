import app from '@crossbind/extension-app';
import nativeUI from '@crossbind/extension-native-ui';
import calendar from '../calendar/index.js';
import transcript from './table/index.js';

export default {
    name: 'crossbind-native-chat',
    output: 'app',
    platforms: ['ios', 'android'],
    outDir: 'release',
    extensions: [
        app({ name: 'Chat UI', window: { backgroundColor: '#efe7dd' } }),
        nativeUI(),
        calendar(),
        ...(process.env.CHAT_TABLE === '1' ? [transcript()] : []),
    ],
};
