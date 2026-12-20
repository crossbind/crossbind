import app from '@crossbind/extension-app';
import nativeUI from '@crossbind/extension-native-ui';

export default {
    name: 'crossbind-example-native-ui',
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
    extensions: [app({ id: 'dev.crossbind.example.notes', name: 'Field notes' }), nativeUI()],
};
