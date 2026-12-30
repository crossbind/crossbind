import { useState } from 'react';
import { invoke } from '@crossbind/extension-app/page';

// Whether Godot enters VR on this headset, apart from any project, and what to send on where it does not. In a build for
// Meta's alpha channel alone (projects-switch.mjs), so its words are in English only.
export default function GodotCheck() {
    const [said, setSaid] = useState(null);
    const [report, setReport] = useState(null);
    const run = (work) => {
        setSaid(null);
        work().catch((error) => setSaid(error.message));
    };
    return (
        <>
            <div class="label">Godot</div>
            <div class="rows">
                <button type="button" class="row" onClick={() => run(() => invoke('godot.play'))}><span class="main">Open the test scene</span></button>
                <button type="button" class="row" onClick={() => run(async () => setReport(await invoke('godot.report')))}><span class="main">Show the last report</span></button>
                {report && <button type="button" class="row" onClick={() => run(() => navigator.clipboard.writeText(report).then(() => setSaid('Copied.')))}><span class="main">Copy the report</span></button>}
                {said && <p class="note line">{said}</p>}
                {report && <pre class="report">{report}</pre>}
            </div>
        </>
    );
}
