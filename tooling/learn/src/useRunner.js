import { useRef, useState } from 'react';
import { compiled } from './compiled.js';
import { canRunPrebuilt, loadPrebuilt } from './prebuilt.js';
import { MAIN, compileRequest, scriptsOf } from './project.js';
import { runInSandbox } from './sandbox.js';
import { ENGLISH } from './text.js';

const MAX_LINES = 500;
export const unreachable = ({ t } = ENGLISH) => t('The playground service cannot be reached right now.');

// Runs a project's main.js in the sandboxed frame (sandbox.js) against a module: the sample's prebuilt one while it
// serves the project, otherwise one the playground compiler builds. The caller says where a sample's prebuilt module
// is (`prebuilt(sampleId)`, prebuilt.js), how a project compiles (`compile(request)`, which sends the project as a
// compile takes it and resolves to the compiler's answer, compiled.js), whether it can now (`canCompile`) and in which
// language its notices and lines read (`i18n`, text.js). A caller that relays the frame's `learn` gives `relay()`, which
// makes each run its own `{ call(name, options), end() }`. `run` resolves to how the run ended: 'done', 'error',
// 'timeout' or 'stopped' (sandbox.js), 'failed' where no module came, or 'none' where it began none.
export function useRunner({
    compile, canCompile, prebuilt, relay, i18n = ENGLISH,
}) {
    const [phase, setPhase] = useState('idle');
    const [notice, setNotice] = useState(null);
    const [lines, setLines] = useState([]);
    const [buildLog, setBuildLog] = useState('');
    const [lastRun, setLastRun] = useState(null);
    const stopRun = useRef(null);
    const print = (line) => setLines((current) => [...current.slice(-(MAX_LINES - 1)), line]);

    function clear() {
        setLines([]);
        setBuildLog('');
        setNotice(null);
        setLastRun(null);
    }

    async function compileProject(project) {
        const answer = compiled(await compile(compileRequest(project)), i18n);
        if (answer.module) return answer.module;
        setBuildLog(answer.log ?? '');
        setNotice(answer.notice);
        return null;
    }

    async function run({ sampleId, project, original }) {
        const sample = prebuilt(sampleId);
        const fromPrebuilt = canRunPrebuilt(sample, project, original);
        if (phase !== 'idle' || !(fromPrebuilt || canCompile)) return 'none';
        clear();
        const started = performance.now();
        setPhase(fromPrebuilt ? 'loading' : 'compiling');
        let relayed = null;
        try {
            const module = fromPrebuilt ? await loadPrebuilt(sample, i18n) : await compileProject(project);
            if (!module) return 'failed';
            setPhase('running');
            relayed = relay?.() ?? null;
            const runner = runInSandbox({
                js: module.js, wasm: module.wasm, imports: module.imports, code: project.files[MAIN] ?? '', scripts: scriptsOf(project), onOutput: print, relay: relayed?.call, i18n,
            });
            stopRun.current = runner.stop;
            const ended = await runner.done;
            if (ended === 'done') {
                print({ stream: 'done', text: '=> done' });
                setLastRun({ prebuilt: fromPrebuilt, seconds: (performance.now() - started) / 1000 });
            }
            return ended;
        } catch (error) {
            setNotice({ text: error.message || unreachable(i18n) });
            return 'failed';
        } finally {
            relayed?.end();
            stopRun.current = null;
            setPhase('idle');
        }
    }

    return {
        phase, notice, setNotice, lines, buildLog, lastRun, run, clear, stop: () => stopRun.current?.(),
    };
}
