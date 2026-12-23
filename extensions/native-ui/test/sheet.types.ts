import { actions, list, sheet, type SheetOptions } from '../page.js';

const options = {
    title: 'Folders', items: [{ id: 'saved', title: 'Saved' }],
    detents: ['medium', 'large'], initialDetent: 'large', searchPlaceholder: 'Filter',
} as const satisfies SheetOptions;

export function checkSheetTypes(signal: AbortSignal): Promise<string | null> {
    // @ts-expect-error the lower height must come first
    sheet.present({ ...options, detents: ['large', 'medium'] });
    // @ts-expect-error at least one height is required
    sheet.present({ ...options, detents: [] });
    // @ts-expect-error initial height uses a named detent
    sheet.present({ ...options, initialDetent: 0.5 });
    return sheet.present({ ...options, signal });
}

export function checkSecondLineTypes(): Promise<string | null> {
    const items = [{ id: 'saved', title: 'Saved', subtitle: '12 notes' }];
    sheet.present({ title: 'Folders', items });
    // @ts-expect-error a menu of actions has one line a row
    actions.show({ title: 'Folders', items: [{ id: 'saved', title: 'Saved', subtitle: '12 notes' }] });
    return list.open({ title: 'Folders', items: [{ id: 'saved', title: 'Saved', subtitle: '12 notes' }] });
}

export async function checkContentSheetTypes() {
    const result = await sheet.present({
        title: 'New folder',
        content: [
            { type: 'text', text: 'Workspace' },
            { type: 'input', id: 'name', label: 'Name', required: true },
            { type: 'toggle', id: 'pin', label: 'Pin' },
            { type: 'button', id: 'create', label: 'Create' },
            { type: 'button', id: 'draft', label: 'Save draft' },
        ],
        onChange(values, field, signal) {
            signal.throwIfAborted();
            const changed: 'name' | 'pin' | null = field;
            return { hidden: values.pin ? [] : ['name'], values: { pin: changed === 'pin' } };
        },
        async validate({ action, values }, signal) {
            signal.throwIfAborted();
            // @ts-expect-error pin is a boolean
            values.pin.toUpperCase();
            return action === 'create' && !values.name.trim() ? 'Name required' : null;
        },
    });
    if (result) {
        const action: 'create' | 'draft' = result.action;
        const pin: boolean = result.values.pin;
        result.values.name.toUpperCase();
        // @ts-expect-error buttons are actions, not values
        result.values.create;
        return { action, pin };
    }
    // @ts-expect-error list and content modes are mutually exclusive
    await sheet.present({ ...options, content: [{ type: 'text', text: 'Help' }] });
}
