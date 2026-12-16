import matrix from '@crossbind/example-lib-prebuilt-matrix';

export default {
    name: 'crossbind-example-native-executable',
    output: 'executable',
    platforms: ['host'],
    extensions: [matrix()],
};
