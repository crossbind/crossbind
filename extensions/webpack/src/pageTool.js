import fs from 'node:fs';
import path from 'node:path';

// The config names webpack's CLI and Rspack's look for, one of which a project whose page either builds with crossbind()
// has.
const COMMANDS = { rspack: 'rspack', webpack: 'webpack-cli' };
const toolOf = ({ root }) => Object.keys(COMMANDS).find((name) => ['js', 'mjs', 'cjs', 'ts', 'mts', 'cts'].some((ext) => fs.existsSync(path.join(root, `${name}.config.${ext}`))));
const commandOf = project => COMMANDS[toolOf(project)] ?? COMMANDS.webpack;

export default {
    owns: ({ project }) => toolOf(project),
    build: ({ project }) => [commandOf(project), 'build'],
    // webpack's serve builds for development only where the config says so.
    serve: ({ project, port, host }) => [commandOf(project), 'serve', '--mode', 'development', '--port', port, '--host', host],
};
