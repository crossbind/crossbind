#!/usr/bin/env node

import { configFileOf } from './utils/configFile.js';
import { addSystemCommands, createProgram, handleFatal } from './program.js';

// bin.js loads the project before it reads the command line, which fails outside a project; these commands need none.
const program = createProgram();
addSystemCommands(program);
const withoutProject = [...program.commands.map((command) => command.name()), '-V', '--version'];

if (process.argv[2] === 'config' && configFileOf(process.cwd())) {
    await import('./bin.js');
} else if (process.argv[2] === 'config' && !['get', 'list', 'keys'].includes(process.argv[3]) && !process.argv[4]?.includes('.')) {
    const { addConfig, available } = await import('./publish/commands.js');
    const outside = createProgram();
    addConfig(outside, available([]));
    await outside.parseAsync().catch(handleFatal);
} else if (withoutProject.includes(process.argv[2])) {
    await program.parseAsync().catch(handleFatal);
} else {
    await import('./bin.js');
}
