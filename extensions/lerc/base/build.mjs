export default {
    sha256: '38daedd29f8ad4648fe7176a5a0a846b6b9472d26ada08c626dde899cece0806', // v4.3.1.tar.gz
    getURL: (version) => `https://github.com/Esri/lerc/archive/refs/tags/v${version}.tar.gz`,
    buildType: 'cmake',
    // Huffman's trailing decoder read-ahead word is counted in the blob but never written.
    // Zero the allocation so lossless float blobs cannot contain bytes from the heap.
    sourceReplaceList: () => [{
        regex: '\\(unsigned char \\*\\)malloc \\(numBytes \\+ 1\\)',
        replacement: '(unsigned char *)calloc (numBytes + 1, 1)',
        paths: ['src/LercLib/fpl_EsriHuffman.cpp'],
    }],
    // 4.1.1 added a BUILD_SHARED_LIBS option defaulting to ON, so the wasm build emitted
    // libLerc.so and no libLerc.a. Consumers link the static archive on wasm/ios but the
    // shared object on android — pin the option per platform instead of trusting the default.
    getBuildParams: (target) => (target.platform === 'android'
        ? ['-DBUILD_SHARED_LIBS=ON']
        : ['-DBUILD_SHARED_LIBS=OFF']),
};
