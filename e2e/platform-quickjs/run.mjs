// Run separately with node e2e/platform-quickjs/run.mjs.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { buildProducers } from '../platform-abi/producers.mjs';
import { quickjsSource, sources, version } from './source.mjs';

const source = quickjsSource();
const work = dirname(source);
const host = join(work, 'probe');
const options = { cwd: source, stdio: 'inherit', timeout: 90000 };
execFileSync('cc', [
    '-std=gnu11', '-fwrapv', '-D_GNU_SOURCE', `-DCONFIG_VERSION="${version}"`, '-I.',
    ...sources,
    join(import.meta.dirname, 'host.c'), '-lm', '-ldl', '-pthread', '-o', host,
], options);
const script = readFileSync(join(import.meta.dirname, 'probe.mjs'), 'utf8');
for (const [name, library] of Object.entries(buildProducers(work))) {
    execFileSync(host, [library, script], options);
    console.log(`PASS QuickJS ${version} ${name} on ${process.platform}-${process.arch}`);
}
