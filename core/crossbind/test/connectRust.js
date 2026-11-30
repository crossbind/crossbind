import languageApi from '../src/utils/languageApi.js';
import rust from '../../../extensions/rust/src/marks.js';

// Rust's code takes crossbind's services as a project's state loads; a test that loads none connects them, with the
// config it builds with.
export default function connectRust(config = () => ({})) {
    rust.connect(languageApi({ config }));
}
