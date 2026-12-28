// Only the SQLite sample's Wasm sees the file. Give its in-memory copy a
// generated path and use read-only handles. Keep arbitrary SQL out of the UI.
const READONLY = 1;
const ROW = 100;
const DONE = 101;
const LIMIT = 100;

function select(native, db, slot, sql) {
    if (native.sqlite3_prepare_v2(db, sql, -1, slot, null)) throw new Error(native.sqlite3_errmsg(db));
    const query = native.readPointerAt(slot, 0);
    try {
        const columns = Array.from({ length: native.sqlite3_column_count(query) }, (_, i) => native.sqlite3_column_name(query, i));
        const rows = [];
        for (;;) {
            const status = native.sqlite3_step(query);
            if (status === DONE) return { columns, rows };
            if (status !== ROW) throw new Error(native.sqlite3_errmsg(db));
            rows.push(columns.map((_, i) => {
                if (native.sqlite3_column_type(query, i) === 5) return 'NULL';
                if (native.sqlite3_column_type(query, i) === 4) return 'BLOB';
                return native.readCString(native.sqlite3_column_text(query, i));
            }));
        }
    } finally {
        native.sqlite3_finalize(query);
    }
}

export async function openFile(native, file, slot) {
    const folder = native.getRandomPath('/memfs');
    let db, path;
    function close() {
        if (db) native.sqlite3_close(db);
        if (path) native.FS.unlink(path);
        native.FS.rmdir(folder);
    }
    try {
        [path] = await native.autoMountFiles([new File([file], 'catalog.sqlite')], folder);
        const error = native.sqlite3_open_v2(path, slot, READONLY, null);
        db = native.readPointerAt(slot, 0);
        if (error) throw new Error(native.sqlite3_errmsg(db));
        native.sqlite3_exec(db, 'PRAGMA trusted_schema = OFF', null, null, null);
        const tables = select(native, db, slot, "SELECT name FROM pragma_table_list WHERE schema = 'main' AND type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name");
        const names = tables.rows.flat();
        const table = (name) => {
            if (!names.includes(name)) throw new Error('Unknown SQLite table');
            return select(native, db, slot, `SELECT * FROM "${name.replaceAll('"', '""')}" LIMIT ${LIMIT}`);
        };
        return { names, table, close };
    } catch (error) {
        close();
        throw error;
    }
}
