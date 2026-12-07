import { conformanceCpp } from '@crossbind/conformance/config.mjs';
import embindRustDemo from '@crossbind/embind-rust-demo/crossbind.extension.js';
import conformanceRust from '@crossbind/conformance-rust/crossbind.extension.js';
import cargo from '@crossbind/extension-cargo/crossbind.extension.js';
import { name } from './addon.mjs';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: {
        name,
    },
    extensions: [
        // The conformance kit's headers need a prelude and an ignored declaration on every leg.
        cpp({ ...conformanceCpp, paths: { header: ['../conformance/native'] } }),
        embindRustDemo(),
        conformanceRust(),
        // The crates src/index.mjs imports as `cargo:<crate>`, bridged from their own sources.
        cargo({
            uuid: { version: '1', features: ['v4'] },
            semver: '1',
            regex: '1',
            'xxhash-rust': { version: '0.8', features: ['xxh3', 'xxh64', 'xxh32'] },
            'argon2-rust': '1.1',
            'lzma-rust2': '0.16',
        }),
    ],
    paths: {
        config: import.meta.url,
        base: '../..',
        output: 'dist',
    },
};
