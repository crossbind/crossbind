import { catalogAsSql } from './catalog.js';

export async function libraries() {
    if (!globalThis.Crossbind) {
        // An offline build can omit the prebuilt SQLite module.
        const values = catalogAsSql.matchAll(/\('([^']+)', '([^']+)'\)/g);
        const rows = Array.from(values, ([, name, category]) => ({ name, category }));
        return { rows, engine: 'JavaScript fallback' };
    }
    const {
        initNative, sqlite3_libversion, sqlite3_open, sqlite3_exec,
        sqlite3_prepare_v2, sqlite3_step, sqlite3_column_text,
        sqlite3_finalize, sqlite3_close, allocPointer, readPointerAt, readCString,
    } = await import('@crossbind/extension-sqlite3/sqlite3.h');
    await initNative();
    const slot = await allocPointer(1);
    await sqlite3_open(':memory:', slot);
    const db = await readPointerAt(slot, 0);
    await sqlite3_exec(db, catalogAsSql, null, null, null);
    const sql = "select json_group_array(json_object('name', name, 'category', category) order by name) from libraries";
    await sqlite3_prepare_v2(db, sql, -1, slot, null);
    const query = await readPointerAt(slot, 0);
    await sqlite3_step(query);
    const json = await readCString(await sqlite3_column_text(query, 0));
    await sqlite3_finalize(query);
    await sqlite3_close(db);
    return { rows: JSON.parse(json), engine: 'SQLite ' + await sqlite3_libversion() };
}
