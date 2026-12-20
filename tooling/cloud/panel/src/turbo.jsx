import { TURBO, TurboMenu, turboTokens, TurboWindow } from '../../../../landing/src/components/turbo.jsx';

// The landing's Turbo window (landing/src/components/turbo.jsx) around the panel's code and differences.
const TOKENS = turboTokens({ mono: 'var(--mono)' });
export { TOKENS, TURBO };

// A tab's element id, which may hold no space: a build's "first error" tab is first-error.
const idOf = (name) => name.replace(/\s+/g, '-');

export function CodeFrame({ title, number, files, active, onSelect, label, panelId, action, children, message }) {
    const select = (id) => onSelect(files.find((name) => idOf(name) === id));
    return (
        <div className="code-frame">
            <TurboMenu tokens={TOKENS} label={label} tabs={files.map((name) => ({ id: idOf(name), label: name }))} panelId={panelId} active={idOf(active)} onSelect={select}>
                {action}
            </TurboMenu>
            <div className="code-desk">
                <TurboWindow title={title} number={number} className="code-window" id={panelId} role="tabpanel" aria-labelledby={`${panelId}-${idOf(active)}`}>
                    {children}
                </TurboWindow>
            </div>
            {message}
        </div>
    );
}
