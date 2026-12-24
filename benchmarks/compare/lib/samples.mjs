import fs from 'node:fs';
import path from 'node:path';
import * as greet from '../../../landing/src/compare/greet.js';

// The code the compare pages show, which the measurements build: a tool's files by their names there.
const codeOf = (blocks) => Object.fromEntries([blocks].flat().map(({ file, code }) => [file, `${code}\n`]));
export const SAMPLES = Object.fromEntries(Object.entries(greet).map(([name, blocks]) => [
    name, Array.isArray(blocks) || blocks.type ? codeOf(blocks) : Object.fromEntries(Object.entries(blocks).map(([key, block]) => [key, `${block.code}\n`])),
]));
export const [GREET_H, GREET_RS] = [SAMPLES.GREET_H['greet.h'], SAMPLES.GREET_RS['greet.rs']];
export const helper = (file) => fs.readFileSync(path.join(import.meta.dirname, 'page', file), 'utf8');

// A release build of an app shows its console to nobody, so the native function prints a name that starts with "shown",
// with the process it runs in.
const PRINTS = {
    cpp: '  if (name.rfind("shown", 0) == 0) { std::printf("%d %s\\n", getpid(), name.c_str()); std::fflush(stdout); }',
    rust: '  if name.starts_with("shown") { println!("{} {name}", std::process::id()); }',
};
const withPrint = (code, print) => code.replace(/^.*\bgreet\(.*\{$/m, (line) => `${line}\n${print}`);
export const printsCpp = (code) => `#include <cstdio>\n#include <unistd.h>\n${withPrint(code, PRINTS.cpp)}`;
export const printsRust = (code) => withPrint(code, PRINTS.rust);
