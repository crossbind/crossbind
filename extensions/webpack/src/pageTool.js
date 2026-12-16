import fs from 'node:fs';
import path from 'node:path';

// The config names webpack's CLI and Rspack's look for, one of which a project whose page either builds with crossbind()
// has.
const COMMANDS = { rspack: 'rspack', webpack: 'webpack-cli' };
const commandOf = ({ root }) => Object.keys(COMMANDS).filter((name) => ['js', 'mjs', 'cjs', 'ts', 'mts', 'cts'].some((ext) => fs.existsSync(path.join(root, `${name}.config.${ext}`))))
    .map((name) => COMMANDS[name])[0];

export default {
    owns: ({ project }) => Boolean(commandOf(project)),
    build: ({ project }) => [commandOf(project) ?? 'webpack-cli', 'build'],
    // webpack's serve builds for development only where the config says so.
    serve: ({ project, port, host }) => [commandOf(project), 'serve', '--mode', 'development', '--port', port, '--host', host],
};
