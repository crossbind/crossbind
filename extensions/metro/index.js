import metro from './crossbind.extension.js';

// Metro wraps its config and Expo drives it. It has no standalone page command.
export default () => ({ ...metro(), contract: 13 });
