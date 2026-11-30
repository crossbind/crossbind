// The published sysroot image a host build (RUNNER=LOCAL) reads its Rust sysroots out of - the same
// object the web image embeds, not a repackaged copy, so the two channels cannot drift. The index
// digest is the whole contract: the loader verifies the index body against it, then each descriptor
// inside a verified body authenticates the next fetch, down to the layer.
import services from './services.js';

// Read from crossbind's digest table as it is asked for, once crossbind connected Rust's code.
const table = () => services().toolchainDigests;

export default {
    get version() {
        return table().version;
    },
    get image() {
        return `${table().registry}/rust-sysroot`;
    },
    get index() {
        return table().images['rust-sysroot'].index;
    },
};
