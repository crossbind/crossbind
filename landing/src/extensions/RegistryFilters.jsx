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

function Choice({ tokens, isChecked, onChange, count, children }) {
    return (
        <label className="registry-choice" style={{ color: count ? tokens.text : tokens.textMuted, accentColor: tokens.accent }}>
            <input type="checkbox" checked={isChecked} onChange={onChange} />
            <span>{children}</span>
            <span className="registry-count" style={{ fontFamily: tokens.mono, color: tokens.textMuted }}>{count}</span>
        </label>
    );
}

// The selected category stands for the entire path, so clearing its chip clears both levels.
export function activeChoices(groups, filters, t) {
    const group = groups.find(({ id }) => id === filters.group);
    const category = group?.categories.find(({ id }) => id === filters.category);
    const selected = [];
    if (group) selected.push({ id: group.id, label: category?.label ?? group.label, clear: { group: 'all', category: '' } });
    for (const { id, label } of PLATFORMS) {
        if (filters.platforms.includes(id)) selected.push({ id, label, clear: { platforms: toggled(filters.platforms, id) } });
    }
    for (const id of filters.install) {
        selected.push({ id, label: id === 'add' ? 'crossbind add' : t('Included'), clear: { install: toggled(filters.install, id) } });
    }
    return selected;
}

function CategoryButton({ tokens, label, active, expanded, count, onClick }) {
    return (
        <button type="button" className="registry-category" aria-pressed={active} aria-expanded={expanded} onClick={onClick}
            style={{ color: active || expanded ? tokens.accentText : count ? tokens.text : tokens.textMuted }}>
            <span>{label}</span>
            <span className="registry-count" style={{ fontFamily: tokens.mono }}>{count}</span>
        </button>
    );
}

export default function RegistryFilters({ tokens, groups, filters, counts, onChange }) {
    const { t } = useI18n();
    const set = (change) => onChange({ ...filters, ...change });

    return (
        <>
            <Facet tokens={tokens} legend={t('Categories')}>
                <CategoryButton tokens={tokens} label={t('All extensions')} count={counts.group.all}
                    active={filters.group === 'all'} onClick={() => set({ group: 'all', category: '' })} />
                {groups.map(({ id, label, categories }) => {
                    const open = filters.group === id;
                    return (
                        <div key={id}>
                            <CategoryButton tokens={tokens} label={label} count={counts.group[id]}
                                active={open && !filters.category} expanded={categories.length ? open : undefined}
                                onClick={() => set({ group: open && !filters.category ? 'all' : id, category: '' })} />
                            {open && categories.length > 0 && (
                                <div className="registry-children" style={{ borderColor: tokens.borderStrong }}>
                                    {categories.map((category) => (
                                        <CategoryButton key={category.id} tokens={tokens} label={category.label}
                                            active={filters.category === category.id} count={counts.category[category.id] ?? 0}
                                            onClick={() => set({ category: category.id })} />
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </Facet>
            <Facet tokens={tokens} legend={t('Platform')}>
                {PLATFORMS.map((platform) => (
                    <Choice
                        key={platform.id}
                        tokens={tokens}
                        isChecked={filters.platforms.includes(platform.id)}
                        onChange={() => set({ platforms: toggled(filters.platforms, platform.id) })}
                        count={counts.platform[platform.id]}
                    >
                        {platform.label}
                    </Choice>
                ))}
            </Facet>
            <Facet tokens={tokens} legend={t('Install')}>
                <Choice tokens={tokens} isChecked={filters.install.includes('add')} onChange={() => set({ install: toggled(filters.install, 'add') })} count={counts.install.add}>
                    <code className="ltr" style={{ fontFamily: tokens.mono, fontSize: 13 }}>crossbind add</code>
                </Choice>
                <Choice tokens={tokens} isChecked={filters.install.includes('included')} onChange={() => set({ install: toggled(filters.install, 'included') })} count={counts.install.included}>
                    {t('Included')}
                </Choice>
            </Facet>
        </>
    );
}
