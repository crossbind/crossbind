import { useEffect, useState } from 'react';
import {
    PLAYGROUND_DRAFT_KEY, editDraft, projectOf, readDrafts, updateDrafts, without,
} from '@crossbind/learn/src/drafts.js';
import { setFile } from '@crossbind/learn/src/project.js';
import { DEFAULT_SAMPLE, SAMPLES, findSample } from '@crossbind/learn/src/samples.js';
import { useRunner } from '@crossbind/learn/src/useRunner.js';
import Bench from './Bench.jsx';
import { COMPILE_OFF, NO_COMPILE, appPrebuilt } from './parts.js';

// The Playground: every sample, its files in the editor's tabs, Run and the output. An unedited sample, or one whose
// main.js alone changed below its imports, runs its prebuilt module; edits are kept per sample on the device.
export default function Playground() {
    const [stored, setStored] = useState(() => readDrafts(PLAYGROUND_DRAFT_KEY, SAMPLES));
    const sample = findSample(stored.sample) ?? DEFAULT_SAMPLE;
    const runner = useRunner({ compile: NO_COMPILE, canCompile: false, prebuilt: appPrebuilt });
    useEffect(() => runner.clear(), [sample.id]);

    const keep = (change) => {
        setStored((current) => change(current));
        updateDrafts(PLAYGROUND_DRAFT_KEY, SAMPLES, change);
    };
    const pick = (id) => {
        runner.stop();
        keep((store) => ({ ...store, sample: id }));
    };
    const edit = (file, value) => keep((store) => ({ ...store, drafts: editDraft(store.drafts, sample, (project) => setFile(project, file, value)) }));
    const reset = () => keep((store) => ({ ...store, drafts: without(store.drafts, sample.id) }));

    return (
        <div class="pg">
            <div class="head">
                <h1>Playground</h1>
                <label class="pick">
                    <select aria-label="Sample" value={sample.id} disabled={runner.phase !== 'idle'} onChange={(event) => pick(event.target.value)}>
                        {SAMPLES.map((each) => <option key={each.id} value={each.id}>{each.title}</option>)}
                    </select>
                    <i aria-hidden="true">▾</i>
                </label>
            </div>
            <Bench
                key={sample.id}
                sample={sample}
                project={projectOf(sample, stored.drafts[sample.id])}
                runner={runner}
                offWords={COMPILE_OFF.playground}
                grow
                onEdit={edit}
                onReset={reset}
            />
        </div>
    );
}
