import fs from 'node:fs';
import path from 'node:path';

// Both CLIs can have a config in the same project.
const COMMANDS = { rspack: 'rspack', webpack: 'webpack-cli' };
const toolsOf = ({ root }) => Object.keys(COMMANDS).filter((name) => ['js', 'mjs', 'cjs', 'ts', 'mts', 'cts'].some((ext) => fs.existsSync(path.join(root, `${name}.config.${ext}`))));

export default {
    owns: ({ project }) => toolsOf(project),
    build: ({ name }) => [COMMANDS[name], 'build'],
    // webpack's serve builds for development only where the config says so.
    serve: ({ name, port, host }) => [COMMANDS[name], 'serve', '--mode', 'development', '--port', port, '--host', host],
};
