import { configSource } from '../../../tooling/playground/compiler/packages.js';
import Editor from '../../../tooling/learn/src/Editor.jsx';
import { useI18n } from '../i18n/context.jsx';
import { msg } from '../i18n/index.js';
import { CONFIG } from './ProjectPanel.jsx';

// What the playground's two looks (ModernWorkspace.jsx, TurboWorkspace.jsx) share: the open file, and on narrow
// screens the switch between the files, the code and the console, of which one shows at a time (styles.css).

const VIEWS = Object.freeze([{ id: 'files', label: msg('Files') }, { id: 'code', label: msg('Code') }, { id: 'console', label: msg('Console') }]);
const APP_VIEWS = [...VIEWS, { id: 'preview', label: msg('Preview') }];

export const shortName = (name) => name.replace(/^native\//, '');

export function ViewSwitch({
    view, onView, style, buttonStyle, app = false,
}) {
    const { t } = useI18n();
    return (
        <div className="playground-views" style={style}>
            {(app ? APP_VIEWS : VIEWS).map(({ id, label }) => (
                <button key={id} type="button" aria-pressed={view === id} onClick={() => onView(id)} className="tap-target" style={buttonStyle(view === id)}>
                    {t(label)}
                </button>
            ))}
        </div>
    );
}

// The config is the one the compiler writes from the packages, in the order it takes them (validate.js sorts them),
// so it shows read-only.
export function OpenFile({
    tokens, project, sampleId, shown, onEdit,
}) {
    const { t } = useI18n();
    if (shown === CONFIG) {
        return <Editor key={`${sampleId}/${CONFIG}`} tokens={tokens} label={t('{file}, written from the packages', { file: CONFIG })} value={configSource([...project.packages].sort())} onChange={() => {}} fill readOnly />;
    }
    return <Editor key={`${sampleId}/${shown}`} tokens={tokens} label={shown} value={project.files[shown]} onChange={onEdit} fill />;
}
