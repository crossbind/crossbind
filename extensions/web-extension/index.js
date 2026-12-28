// The CLI discovers a package by calling its default factory with no arguments.
export { chrome as default, chrome, firefox } from './src/extension.mjs';
export { safari } from './src/safari.mjs';
