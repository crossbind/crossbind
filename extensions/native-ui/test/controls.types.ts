import { controls, screenStack } from '../page.js';

const tabs = [{ id: 'learn', title: 'Learn', symbol: 'book' }] as const;
await controls.mount({ tabs, accentColor: { light: '#166534', dark: '#7afa96' }, keyboardResize: true }, ({ id }) => id.length);
await controls.mount({ title: 'Lab', actions: [{ id: 'add', title: 'Add' }] }, () => {});
// @ts-expect-error Actions belong to the top bar, which needs a title.
await controls.mount({ tabs, actions: [{ id: 'add', title: 'Add' }] }, () => {});
// @ts-expect-error A colour is a hex, or one for each appearance.
await controls.mount({ tabs, accentColor: 'green' }, () => {});
await controls.update({ selected: 'learn', hidden: false });
// @ts-expect-error The title stays as it was mounted.
await controls.update({ title: 'Lab' });

const stack = screenStack();
await stack.push(() => {}, async () => {});
stack.rest(stack.depth > 1);
await stack.back();
stack.dispose();
