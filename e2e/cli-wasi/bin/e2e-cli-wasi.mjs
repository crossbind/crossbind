#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const wasm = fileURLToPath(new URL('../dist/crossbind-e2e-cli-wasi-wasi-wasm32-st-release.wasm', import.meta.url));
const { error, status } = spawnSync('wasmtime', ['run', '--dir=.', '--argv0', 'e2e-cli-wasi', wasm, ...process.argv.slice(2)], { stdio: 'inherit' });
if (error) throw error;
process.exitCode = status ?? 1;
