import { REPO_URL } from '../../data.js';
import { useI18n } from '../../i18n/context.jsx';
import { licenseUrlOf } from '../../ports/catalog.js';
import { Label } from '../AppCard.jsx';
import { decimal, grouped } from '../controls.jsx';

const DIRECTORY = '/memfs/gdalapps';

export const size = (bytes, lang) => {
    if (bytes >= 1e6) return `${decimal(bytes / 1e6, 2, lang)} MB`;
    if (bytes >= 1e4) return `${decimal(bytes / 1000, 1, lang)} KB`;
    return `${grouped(bytes, lang)} B`;
};
const failed = (error) => (error?.message ?? String(error)).replace(/^std::[\w:]+: /, '').trim();
// Native exceptions arrive as "std::runtime_error: <what>"; the card shows only the what.
export const plainly = (work) => async (m) => {
    try {
        return await work(m);
    } catch (error) {
        throw new Error(failed(error));
    }
};

// A folder of its own for every call that writes: m.FS.writeFile appends to an existing file, and
// GDAL refuses to create a dataset over one.
let folders = 0;
export async function freshFolder(m, name) {
    folders += 1;
    const folder = `${DIRECTORY}/${name}-${folders}`;
    await m.FS.mkdirTree(folder);
    return folder;
}

export function Segmented({ tokens, label, value, options, onChange, disabled }) {
    const { lang } = useI18n();
    return (
        <div role="group" aria-label={label} style={{ minWidth: 0 }}>
            <Label tokens={tokens}>{label.toLocaleUpperCase(lang)}</Label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {options.map(([id, text]) => (
                    <button
                        key={id}
                        type="button"
                        className="tap-target"
                        aria-pressed={value === id}
                        disabled={disabled}
                        onClick={() => onChange(id)}
                        style={{
                            padding: '7px 11px',
                            borderRadius: 8,
                            fontSize: 13,
                            cursor: disabled ? 'progress' : 'pointer',
                            background: value === id ? tokens.pillBg : 'transparent',
                            color: value === id ? tokens.text : tokens.textDim,
                            border: `1px solid ${value === id ? tokens.accent : tokens.border}`,
                        }}
                    >
                        {text}
                    </button>
                ))}
            </div>
        </div>
    );
}

// Serving this module conveys GEOS and libiconv, which it links statically, so every app links their sources.
export function LicenseNote({ tokens }) {
    const { t } = useI18n();
    const external = { target: '_blank', rel: 'noreferrer', style: { color: tokens.accentText, textDecoration: 'underline', textUnderlineOffset: 3 } };
    return (
        <span>
            {`${t('GDAL is MIT; this module also links GEOS and libiconv, which are LGPL:')} `}
            <a href={licenseUrlOf('gdal')} {...external}>{t('license')}</a>
            {' · '}
            <a href="https://github.com/libgeos/geos" {...external}>{t('GEOS source')}</a>
            {' · '}
            <a href="https://www.gnu.org/software/libiconv/" {...external}>{t('libiconv source')}</a>
            {' · '}
            <a href={`${REPO_URL}/tree/main/extensions/gdal`} {...external}>{t('build recipe')}</a>
        </span>
    );
}
