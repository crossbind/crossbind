import { useEffect, useMemo, useRef, useState } from 'react';
import { inline } from '../../../tooling/learn/src/inline.jsx';
import RegistryCard from '../extensions/RegistryCard.jsx';
import RegistryFilters, { activeChoices } from '../extensions/RegistryFilters.jsx';
import {
    NO_FILTERS, PLATFORMS, facetCounts, filterRows, filtersOf, registryAddress, searchText, sortRows,
} from '../extensions/registry.js';
import { useI18n } from '../i18n/context.jsx';
import { plural, translateCount } from '../i18n/index.js';

// /extensions/ (pages/extensions.js) as a registry: a search, the filters of extensions/registry.js beside a card per
// package (extensions/RegistryCard.jsx), sorted by category or name. The page renders every card, so a reader without
// script and a search engine see them all; the site's Extensions menu opens a group by its #hash.

const EXTENSIONS = plural('{count} extension', '{count} extensions');
const LIBRARIES = plural('{count} prebuilt C and C++ library', '{count} prebuilt C and C++ libraries');
const PLATFORM_COUNT = plural('{count} platform', '{count} platforms');

// Every card's row, with the group it sits in and where, in the catalog's order.
const rowsOf = (groups) =>
    groups.flatMap((group) => [
        ...group.categories.flatMap((category) => category.rows.map((row) => ({ ...row, group: group.id, place: `${group.label} / ${category.label}` }))),
        ...group.rows.map((row) => ({ ...row, group: group.id, place: group.label })),
    ]);

function SearchIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
        </svg>
    );
}

// Start with the complete static catalog, then restore deep links and browser history.
function useRegistryFilters(groups) {
    const [filters, setFilters] = useState(NO_FILTERS);
    useEffect(() => {
        const restore = () => {
            const url = new URL(window.location.href);
            const next = filtersOf(url, groups);
            if (groups.some(({ id }) => url.hash === '#' + id)) {
                window.history.replaceState(null, '', registryAddress(url, next));
            }
            setFilters(next);
        };
        restore();
        window.addEventListener('hashchange', restore);
        window.addEventListener('popstate', restore);
        return () => {
            window.removeEventListener('hashchange', restore);
            window.removeEventListener('popstate', restore);
        };
    }, [groups]);
    const pick = (next, replace = false) => {
        const address = registryAddress(window.location, next);
        if (address !== window.location.pathname + window.location.search + window.location.hash) {
            if (replace) window.history.replaceState(null, '', address);
            else window.history.pushState(null, '', address);
        }
        setFilters(next);
    };
    return [filters, pick];
}

// "/" puts the cursor in the search, as a registry's does, unless the reader is typing elsewhere.
function useSlashToSearch(ref) {
    useEffect(() => {
        const onKey = (event) => {
            if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
            if (event.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
            event.preventDefault();
            ref.current?.focus();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);
}

export default function ExtensionsPage({ tokens, page }) {
    const { lang, t } = useI18n();
    const groups = page.groups;
    const rows = useMemo(() => rowsOf(groups).map((row) => ({ ...row, search: searchText(row, lang, t) })), [groups, lang]);
    const groupIds = groups.map(({ id }) => id);
    const collator = useMemo(() => new Intl.Collator(lang), [lang]);
    const [filters, pick] = useRegistryFilters(groups);
    const [isFilterOpen, setFilterOpen] = useState(false);
    const search = useRef(null);
    useSlashToSearch(search);

    const textOf = (row) => row.search;
    const shown = sortRows(filterRows(rows, filters, textOf, lang), filters.sort, collator);
    const counts = facetCounts(rows, filters, textOf, lang, groupIds, shown);
    const choices = activeChoices(groups, filters, t);
    const count = (forms, value) => translateCount(lang, value, forms, { count: value });

    return (
        <main id="content">
            {/* The ids the site's Extensions menu and search link: the page opens at its top with that group picked. */}
            {groups.map(({ id }) => <span key={id} id={id} className="registry-anchor" />)}
            <section className="registry-page" style={{ padding: '52px var(--content-x) 80px' }}>
                <h1 style={{ fontSize: 'clamp(36px, 5vw, 54px)', fontWeight: 600, letterSpacing: -2, lineHeight: 1.02, margin: 0, color: tokens.text }}>{page.title}</h1>
                <p className="registry-stats" style={{ color: tokens.textDim }}>
                    <span>{count(EXTENSIONS, rows.length)}</span>
                    <span>{count(LIBRARIES, rows.filter(({ role }) => role === 'library').length)}</span>
                    <span>{count(PLATFORM_COUNT, PLATFORMS.length)}</span>
                </p>

                <label className="registry-search" style={{ border: `1px solid ${tokens.borderStrong}`, color: tokens.textMuted }}>
                    <SearchIcon />
                    <input
                        ref={search}
                        type="search"
                        value={filters.query}
                        onInput={(event) => pick({ ...filters, query: event.target.value }, true)}
                        placeholder={t('Search extensions by name, category or platform')}
                        aria-label={t('Search extensions by name, category or platform')}
                        style={{ color: tokens.text }}
                    />
                    <kbd aria-hidden="true" style={{ fontFamily: tokens.mono, border: `1px solid ${tokens.borderStrong}`, color: tokens.textDim }}>/</kbd>
                </label>

                <div className="registry">
                    <button type="button" className="registry-filter-toggle" aria-expanded={isFilterOpen} aria-controls="registry-filters" onClick={() => setFilterOpen(!isFilterOpen)} style={{ border: `1px solid ${tokens.borderStrong}`, color: tokens.text }}>
                        {t('Filters')}{choices.length > 0 && ` (${choices.length})`}
                    </button>
                    <aside id="registry-filters" className="registry-filters" data-open={isFilterOpen ? 'true' : undefined}>
                        <RegistryFilters tokens={tokens} groups={groups} filters={filters} counts={counts} onChange={pick} />
                    </aside>
                    <section className="registry-results">
                        {choices.length > 0 && (
                            <div className="registry-active" style={{ color: tokens.accentText }}>
                                {choices.map(({ id, label, clear }) => (
                                    <button key={id} type="button" aria-label={t('Remove {label} filter', { label })} onClick={() => pick({ ...filters, ...clear })}>
                                        <bdi>{label}</bdi> <span aria-hidden="true">×</span>
                                    </button>
                                ))}
                                <button type="button" onClick={() => pick(NO_FILTERS)}>{t('Clear filters')}</button>
                            </div>
                        )}
                        <div className="registry-bar" style={{ borderBottom: `1px solid ${tokens.border}`, color: tokens.textDim }}>
                            <span aria-live="polite">{count(EXTENSIONS, shown.length)}</span>
                            <label className="registry-sort">
                                {t('Sort by')}
                                <select value={filters.sort} onChange={(event) => pick({ ...filters, sort: event.target.value })} style={{ color: tokens.text }}>
                                    <option value="category">{t('Category')}</option>
                                    <option value="name">{t('Name')}</option>
                                </select>
                            </label>
                        </div>
                        {shown.length ? (
                            <ul className="registry-list">
                                {shown.map((row) => <RegistryCard key={row.href} tokens={tokens} row={row} />)}
                            </ul>
                        ) : (
                            <div className="registry-empty" style={{ color: tokens.textDim }}>
                                <p>{t('No extension matches.')}</p>
                                <button type="button" onClick={() => pick(NO_FILTERS)} style={{ color: tokens.accentText }}>{t('Clear filters')}</button>
                            </div>
                        )}
                    </section>
                </div>

                {page.blocks.map((block) =>
                    block.type === 'p' ? (
                        <p key={block.text} style={{ fontSize: 14, lineHeight: 1.65, color: tokens.textDim, margin: '36px 0 0', maxWidth: 720 }}>
                            {inline(block.text, tokens)}
                        </p>
                    ) : null,
                )}
            </section>
        </main>
    );
}
