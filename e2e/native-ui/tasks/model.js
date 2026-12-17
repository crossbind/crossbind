const storageKey = 'native-ui.tasks.v1';
export const priorities = ['Low', 'Normal', 'High'];
export const sorts = ['Newest', 'Due date', 'Priority'];

export function localDay(date = new Date()) {
    const pad = n => String(n).padStart(2, '0');
    return [date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())].join('-');
}

function examples() {
    const now = new Date();
    const today = localDay(now);
    now.setDate(now.getDate() + 1);
    const tomorrow = localDay(now);
    return [
        { id: 'brief', title: 'Review the launch brief', due: today, priority: 'High', done: false },
        { id: 'copy', title: 'Edit welcome email', due: today, priority: 'Normal', done: false },
        { id: 'photos', title: 'Choose cover photos', due: tomorrow, priority: 'Low', done: false },
        { id: 'notes', title: 'Share meeting notes', due: today, priority: 'Normal', done: true },
    ];
}

export function validTitle(title) {
    return typeof title === 'string' && title.trim().length > 0 && title.trim().length <= 120 && !/[\0\r\n]/.test(title);
}

function validTask(task) {
    if (typeof task?.id !== 'string' || !/^[\w-]+$/.test(task.id) || !validTitle(task.title)
        || !priorities.includes(task.priority) || typeof task.done !== 'boolean'
        || typeof task.due !== 'string' || !/^(19\d\d|20\d\d|2100)-\d\d-\d\d$/.test(task.due)) return false;
    const date = new Date(task.due + 'T00:00:00Z');
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === task.due;
}

export function readTasks(storage) {
    const raw = storage.getItem(storageKey);
    if (raw === null) return saveTasks(storage, examples());
    const tasks = JSON.parse(raw);
    if (!Array.isArray(tasks) || !tasks.every(validTask) || new Set(tasks.map(t => t.id)).size !== tasks.length)
        throw new Error('Invalid task data');
    return tasks;
}

export function saveTasks(storage, tasks) {
    storage.setItem(storageKey, JSON.stringify(tasks));
    return tasks;
}

export function upsert(tasks, draft) {
    const task = { ...draft, title: draft.title.trim() };
    if (!validTask(task)) throw new Error('Invalid task');
    if (!tasks.some(t => t.id === task.id)) return [task, ...tasks];
    return tasks.map(t => t.id === task.id ? task : t);
}

export function visibleTasks(tasks, { query, filter, sort }) {
    const term = query.trim().toLowerCase();
    const rows = tasks.filter(t => (filter === 'All' || t.done === (filter === 'Done'))
        && t.title.toLowerCase().includes(term));
    if (sort === 'Due date') rows.sort((a, b) => a.due.localeCompare(b.due));
    if (sort === 'Priority') rows.sort((a, b) => priorities.indexOf(b.priority) - priorities.indexOf(a.priority));
    return rows;
}
