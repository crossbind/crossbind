import { useI18n } from '../i18n/context.jsx';
import { PLATFORMS } from './registry.js';

// The filters beside /extensions/'s cards (pages/ExtensionsPage.jsx): one group, the platforms a package must run on
// every one of, and whether `crossbind add` adds it. Each choice counts what picking it would show (registry.js).

const toggled = (list, id) => (list.includes(id) ? list.filter((one) => one !== id) : [...list, id]);

function Facet({ tokens, legend, children }) {
    return (
        <fieldset className="registry-facet">
            <legend style={{ color: tokens.textMuted }}>{legend}</legend>
            {children}
        </fieldset>
    );
}

function Choice({ tokens, type, name, isChecked, onChange, count, children }) {
    return (
        <label className="registry-choice" style={{ color: count ? tokens.text : tokens.textMuted, accentColor: tokens.accent }}>
            <input type={type} name={name} checked={isChecked} onChange={onChange} />
            <span>{children}</span>
            <span className="registry-count" style={{ fontFamily: tokens.mono, color: tokens.textMuted }}>{count}</span>
        </label>
    );
}

export default function RegistryFilters({ tokens, groups, filters, counts, onChange }) {
    const { t } = useI18n();
    const set = (change) => onChange({ ...filters, ...change });

    return (
        <>
            <Facet tokens={tokens} legend={t('Group')}>
                {[{ id: 'all', label: t('All') }, ...groups].map((group) => (
                    <Choice
                        key={group.id}
                        tokens={tokens}
                        type="radio"
                        name="registry-group"
                        isChecked={filters.group === group.id}
                        onChange={() => set({ group: group.id })}
                        count={counts.group[group.id]}
                    >
                        {group.label}
                    </Choice>
                ))}
            </Facet>
            <Facet tokens={tokens} legend={t('Platform')}>
                {PLATFORMS.map((platform) => (
                    <Choice
                        key={platform.id}
                        tokens={tokens}
                        type="checkbox"
                        isChecked={filters.platforms.includes(platform.id)}
                        onChange={() => set({ platforms: toggled(filters.platforms, platform.id) })}
                        count={counts.platform[platform.id]}
                    >
                        {platform.label}
                    </Choice>
                ))}
            </Facet>
            <Facet tokens={tokens} legend={t('Install')}>
                <Choice tokens={tokens} type="checkbox" isChecked={filters.install.includes('add')} onChange={() => set({ install: toggled(filters.install, 'add') })} count={counts.install.add}>
                    <code className="ltr" style={{ fontFamily: tokens.mono, fontSize: 13 }}>crossbind add</code>
                </Choice>
                <Choice tokens={tokens} type="checkbox" isChecked={filters.install.includes('included')} onChange={() => set({ install: toggled(filters.install, 'included') })} count={counts.install.included}>
                    {t('Included')}
                </Choice>
            </Facet>
        </>
    );
}
