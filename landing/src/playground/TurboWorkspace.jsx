import { TURBO, TurboWindow, turboOutputTokens, turboTokens } from '../components/turbo.jsx';
import { useI18n } from '../i18n/context.jsx';
import { FileList, PackageList, plainButton } from './ProjectPanel.jsx';
import { ConsoleLines, runInfo } from '../../../tooling/learn/src/output.jsx';
import { isAppProject } from '../../../tooling/learn/src/project.js';
import { OpenFile, ViewSwitch, shortName } from './workspace.jsx';
import './preview.css';

// The Turbo look: Turbo C++'s windows on its blue desktop, the project and its packages beside the editor and the
// output below. Only the colours, frames and font differ; the parts are the modern look's. Inside it the site's
// light and dark do not apply.

function AddButton({ tokens, onClick, disabled, children }) {
    return (
        <button type="button" onClick={onClick} disabled={disabled} className="tap-target turbo-list-action" style={{ ...plainButton, padding: '0 8px', color: tokens.textMuted, fontFamily: tokens.mono }}>
            {children}
        </button>
    );
}

export default function TurboWorkspace({
    tokens, project, sampleId, shown, view, preview, busy, creating, lines, buildLog, lastRun, intro,
    onView, onOpen, onCreating, onCreateFile, onRemoveFile, onAddPackage, onRemovePackage, onEdit,
}) {
    const i18n = useI18n();
    const { t } = i18n;
    // Each window clears the title by 8px. Align the first line of code with
    // the centre of the first file row and both layers of the editor.
    const turbo = { ...turboTokens(tokens), rowFontSize: 13, editorPadding: '3px 12px 12px' };
    const output = turboOutputTokens(tokens);
    const app = isAppProject(project);
    const content = { flex: 1, minHeight: 0, minWidth: 0, overflow: 'auto', overflowX: 'hidden', padding: '8px 4px 4px' };
    const viewButton = (selected) => ({
        flex: '1 1 auto', minWidth: 0, height: 44, justifyContent: 'center',
        padding: '2px var(--view-pad, 4px)', overflowWrap: 'anywhere',
        fontFamily: tokens.mono, fontSize: 'var(--view-size, 13px)',
        appearance: 'none', border: 0, borderRadius: 0, cursor: 'pointer',
        color: TURBO.black, background: selected ? TURBO.green : 'transparent',
    });

    return (
        <>
            <ViewSwitch app={app} view={view} onView={onView} buttonStyle={viewButton} style={{ background: TURBO.gray, padding: '0 4px', borderTop: `1px solid ${TURBO.black}` }} />
            <div className="playground-split">
                <div className="turbo-body" data-app={app} data-device-visible={view === 'preview'} style={{ background: TURBO.blue, color: TURBO.yellow, fontFamily: tokens.mono, fontSize: 13, lineHeight: '20px' }}>
                    <TurboWindow title={t('Project')} className="playground-pane turbo-project" data-shown={view === 'files'}>
                        <div style={content}>
                            <FileList
                                tokens={turbo}
                                project={project}
                                active={shown}
                                disabled={busy}
                                creating={creating}
                                onCreating={onCreating}
                                onOpen={onOpen}
                                onCreateFile={onCreateFile}
                                onRemoveFile={onRemoveFile}
                            />
                            <AddButton tokens={turbo} onClick={() => onCreating(true)} disabled={busy}>{`[+] ${t('New file')}`}</AddButton>
                        </div>
                    </TurboWindow>
                    {!app && (
                        <TurboWindow title={t('Packages')} className="playground-pane turbo-packages" data-shown={view === 'files'}>
                            <div style={content}>
                                <PackageList tokens={turbo} project={project} disabled={busy} onRemovePackage={onRemovePackage} />
                                <AddButton tokens={turbo} onClick={onAddPackage} disabled={busy}>{`[+] ${t('Add package')}`}</AddButton>
                            </div>
                        </TurboWindow>
                    )}
                    <TurboWindow title={shortName(shown)} number="1" label={t('Editor, {name}', { name: shown })} className="playground-pane turbo-editor" data-shown={view === 'code'}>
                        <div style={{ flex: 1, minHeight: 0, paddingTop: 8 }}>
                            <OpenFile tokens={turbo} project={project} sampleId={sampleId} shown={shown} onEdit={onEdit} />
                        </div>
                    </TurboWindow>
                    <TurboWindow title={t('Console')} number={app ? null : runInfo(lastRun, { short: true, i18n })} background={TURBO.black} className="playground-pane turbo-output" data-shown={view === 'console'}>
                        <div style={{ ...content, padding: '12px' }}>
                            {app && !lines.length
                                ? <span style={{ color: output.codeMuted }}>{t('None yet.')}</span>
                                : <ConsoleLines tokens={output} lines={lines} buildLog={app ? null : buildLog} intro={intro} i18n={i18n} />}
                        </div>
                    </TurboWindow>
                </div>
                {preview && (
                    <section aria-label={t('Preview')} className="playground-pane turbo-preview" data-shown={view === 'preview'}>
                        {preview}
                    </section>
                )}
            </div>
        </>
    );
}
