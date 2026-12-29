import { useEffect, useState } from 'react';
import {
    PLAYGROUND_DRAFT_KEY, editDraft, projectOf, readDrafts, updateDrafts, without,
} from '@crossbind/learn/src/drafts.js';
import { addPackage, removePackage, setFile } from '@crossbind/learn/src/project.js';
import { DEFAULT_SAMPLE, SAMPLES, findSample } from '@crossbind/learn/src/samples.js';
import { useRunner } from '@crossbind/learn/src/useRunner.js';
import Bench from './Bench.jsx';
import LightGrid from './LightGrid.jsx';
import { i18n, t } from './i18n/index.js';
import Packages from './Packages.jsx';
import { usePages } from './pages.js';
import { COMPILE_OFF, appPrebuilt } from './parts.js';
import { compilingOf } from './projects.js';

// The Playground: every sample, its files in the editor's tabs, Run and the output, and the packages a project takes.
// An unedited sample, or one whose main.js alone changed below its imports, runs its prebuilt module; any other compiles
// with the account signed in. Edits are kept per sample on the device.
export default function Playground({
    isShown, again, account, compile, left, onSignIn,
}) {
    const [stored, setStored] = useState(() => readDrafts(PLAYGROUND_DRAFT_KEY, SAMPLES));
    const [isPicking, setPicking] = useState(false);
    const pages = usePages({ isShown, again });
    const sample = findSample(stored.sample) ?? DEFAULT_SAMPLE;
    const runner = useRunner({ ...compilingOf(account, compile), prebuilt: appPrebuilt, i18n });
    useEffect(() => runner.clear(), [sample.id]);

    const keep = (change) => {
        setStored((current) => change(current));
        updateDrafts(PLAYGROUND_DRAFT_KEY, SAMPLES, change);
    };
    const pick = (id) => {
        runner.stop();
        keep((store) => ({ ...store, sample: id }));
    };
    const change = (made) => keep((store) => ({ ...store, drafts: editDraft(store.drafts, sample, made) }));
    const edit = (file, value) => change((project) => setFile(project, file, value));
    const reset = () => keep((store) => ({ ...store, drafts: without(store.drafts, sample.id) }));
    const project = projectOf(sample, stored.drafts[sample.id]);

    if (isPicking) {
        return (
            <Packages
                project={project}
                onAdd={(id) => change((made) => addPackage(made, id))}
                onRemove={(id) => change((made) => removePackage(made, id))}
                root={pages.root}
                onBack={pages.back}
            />
        );
    }
    return (
        <div ref={pages.root} class="pg">
            <div class="head">
                <h1>{t('Playground')}</h1>
                <label class="pick">
                    <select aria-label={t('Sample')} value={sample.id} disabled={runner.phase !== 'idle'} onChange={(event) => pick(event.target.value)}>
                        {SAMPLES.map((each) => <option key={each.id} value={each.id}>{t(each.title)}</option>)}
                    </select>
                    <i aria-hidden="true">▾</i>
                </label>
            </div>
            {__APP_XR__ && isShown && <LightGrid disabled={runner.phase !== 'idle'} />}
            <Bench
                key={sample.id}
                sample={sample}
                project={project}
                runner={runner}
                offWords={COMPILE_OFF.playground}
                grow
                account={account}
                left={left}
                onSignIn={onSignIn}
                onPackages={() => pages.open(() => setPicking(true), () => setPicking(false))}
                onEdit={edit}
                onReset={reset}
            />
        </div>
    );
}
