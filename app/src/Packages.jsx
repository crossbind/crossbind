import { PACKAGES, conflictingPackage } from '../../tooling/playground/compiler/packages.js';
import { canAddPackage, usageOf } from '@crossbind/learn/src/project.js';
import { msg, t } from './i18n/index.js';
import { fullWords } from './projects.js';

const SOURCES = Object.freeze([['port', msg('crossbind ports')], ['crate', 'crates.io'], ['conan', 'ConanCenter']]);

// Packages, the Playground's, a page under it: the compiler's list by source, a name over its summary with Add or
// Remove, and under one added the line that uses it, which Add writes into main.js where main.js imports it. No search
// and no versions: crossbind.config.js's tab shows what a compile takes. A project with a package compiles.
export default function Packages({
    project, root, onAdd, onRemove, onBack,
}) {
    const isFull = !canAddPackage(project);
    return (
        <div ref={root} class="page">
            <div class="crumb"><button type="button" onClick={onBack}>{`‹ ${t('Playground')}`}</button></div>
            <div class="head"><h1>{t('Packages')}</h1></div>
            {isFull && <p class="hint">{fullWords()}</p>}
            {SOURCES.map(([source, label]) => (
                <section key={source} aria-label={t(label)}>
                    <div class="label">{t(label)}</div>
                    <div class="rows">
                        {PACKAGES.filter((pkg) => pkg.source === source).map((pkg) => {
                            const isAdded = project.packages.includes(pkg.id);
                            const conflict = conflictingPackage(project.packages, pkg.id);
                            return (
                                <div key={pkg.id} class="row top" role="group" aria-label={pkg.name}>
                                    <span class="main">
                                        <span class="name">{pkg.name}</span>
                                        <span class="words">{t(pkg.summary)}</span>
                                        {conflict && <span class="words">{t('Choose one source for zlib. Remove {name} first.', { name: conflict })}</span>}
                                        {isAdded && <span class="use">{usageOf(pkg).line}</span>}
                                    </span>
                                    {isAdded
                                        ? <button type="button" class="act" onClick={() => onRemove(pkg.id)}>{t('Remove')}</button>
                                        : <button type="button" class="act" disabled={isFull || Boolean(conflict)} title={isFull ? fullWords() : undefined} onClick={() => onAdd(pkg.id)}>{t('Add')}</button>}
                                </div>
                            );
                        })}
                    </div>
                </section>
            ))}
        </div>
    );
}
