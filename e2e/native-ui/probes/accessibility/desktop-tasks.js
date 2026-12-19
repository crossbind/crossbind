import { invoke } from '@crossbind/core-app-page';
import { readTasks } from '../../tasks/model.js';

// Only the E2E board sees this key. The example's own tasks are untouched.
const key = 'native-ui.probe.tasks.v1';
const storage = {
    getItem: () => localStorage.getItem(key),
    setItem: (_, value) => localStorage.setItem(key, value),
};

export async function checkTasks(route, load, restore) {
    if (!restore) localStorage.removeItem(key);
    if (restore && localStorage.getItem(key) === null) throw Error('Missing stored tasks');
    const inspect = action => invoke('a11yprobe.desktop', { action: 'tasks:' + action });
    async function until(label, test) {
        const end = performance.now() + 4500;
        let s;
        do {
            s = await inspect('');
            if (test(s)) return;
            await new Promise(resolve => setTimeout(resolve, 40));
        } while (performance.now() < end);
        throw Error(label + ' ' + JSON.stringify(s));
    }
    await load(storage);
    if (route.current === 'home') await route.push('tasks');
    await until('board', s => s.board && s.rows === (restore ? 5 : 4) && s.height > 50);
    if (!restore) {
        const saved = localStorage.getItem(key);
        await inspect('new');
        await until('new', s => s.editor && !s.valid && s.fieldWidth > 100);
        await inspect('write');
        await until('write', s => s.title === 'Desktop plan' && s.valid);
        const depth = route.depth;
        route.back();
        await until('back to board', s => route.current === 'tasks' && route.depth === depth - 1 &&
            s.board && !s.editor && s.rows === 4 && s.all);
        if (localStorage.getItem(key) !== saved) throw Error('Back changed stored tasks');
        history.forward();
        await until('forward to draft', s => route.current === 'task-editor' && route.depth === depth &&
            !s.board && s.editor && s.title === 'Desktop plan' && s.valid);
        await inspect('save');
        await until('save', s => s.rows === 5 && s.first.startsWith('Desktop plan'));
        await inspect('open');
        await until('open', s => s.editor && s.title === 'Desktop plan');
        await inspect('rename');
        await until('rename', s => s.title === 'Plan 🧩');
        await inspect('save');
        await until('edited', s => s.rows === 5 && s.first.startsWith('Plan 🧩'));
        if (readTasks(storage)[0]?.title !== 'Plan 🧩') throw Error('Missing edit');
    } else {
        await until('restored', s => s.first.startsWith('Plan 🧩'));
        await inspect('done');
        await until('done', s => s.rows === 1 && s.first.includes('Done') && s.done && !s.all);
        const repeated = await inspect('done');
        if (!repeated.done || repeated.all) throw Error('Lost selected tab on repeat');
        await inspect('all');
        await until('all', s => s.rows === 5 && s.all && !s.done);
        await inspect('sort');
        await until('sorted', s => s.sorted && s.first.startsWith('Review the launch brief'));
        await inspect('find');
        await until('search', s => s.rows === 1 && s.first.startsWith('Plan 🧩'));
        await inspect('open');
        await until('editor', s => s.editor && s.title === 'Plan 🧩');
        await inspect('delete');
        await until('confirm', s => s.confirm);
        await inspect('confirm');
        await until('deleted', s => s.board && !s.rows);
        if (readTasks(storage).length !== 4 || readTasks(storage).some(t => t.title === 'Plan 🧩'))
            throw Error('Deletion not persisted');
        localStorage.removeItem(key);
    }
}
