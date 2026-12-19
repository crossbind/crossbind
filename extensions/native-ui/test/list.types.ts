import { list } from '../page.js';

export async function checkListTypes(element: HTMLElement) {
    const items = [{ id: 'one', name: 'Ada', avatar: '/assets/ada.png', unread: 7 }];
    const chats = await list.mount(element, {
        label: 'Chats',
        items,
        actions: [{ id: 'archive', title: 'Archive' }],
        onAction: (action, id, index) => [action.toLowerCase(), id.toLowerCase(), index.toFixed()],
        renderItem: (chat, index) => ({
            type: 'row',
            children: [
                { type: 'image', src: chat.avatar, radius: 24 },
                { type: 'column', children: [
                    { type: 'text', text: chat.name, bold: true },
                    { type: 'text', text: String(index) },
                ] },
                { type: 'badge', value: chat.unread },
            ],
        }),
    });
    await chats.reload(items);
    await chats.applyChange(items, { type: 'update', index: 0 });
    await chats.applyChange([], { type: 'remove', index: 0 });
    await chats.applyChange(items, { type: 'insert', index: 0 });
    // @ts-expect-error The renderer requires more than an id.
    await chats.reload([{ id: 'two' }]);
    await list.mount(element, {
        label: 'Lazy',
        items: { length: 10000, at: i => ({ id: String(i), number: i }) },
        renderItem: item => ({ type: 'row', children: [{ type: 'text', text: item.number.toFixed() }] }),
    });
    await list.mount(element, { label: 'Basic', items: [{ id: 'a', title: 'Name' }] });
}
