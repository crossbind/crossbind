// The home page's SQLite run is the playground's SQLite sample (tooling/learn/src/samples/sqlite): the page shows its
// calls writing the page where the sample logs, and runs them on the sample's prebuilt module, which binds what the
// sample imports. The SQL is the query the sample prepares; a test holds the two together.

export const CATALOG_QUERY = `
select json_group_array(json_object(
    'category', category, 'libraries', libraries, 'names', names
) order by libraries desc, category)
from (select category, count(*) as libraries,
             group_concat(name, ', ') as names
      from libraries group by category);
`;

// The sample's opening: the database, through the pointer slot sqlite3_open hands it back in, filled from its catalog.
export async function openCatalog(native, catalogAsSql) {
    const slot = await native.allocPointer(1);
    await native.sqlite3_open(':memory:', slot);
    const db = await native.readPointerAt(slot, 0);
    await native.sqlite3_exec(db, catalogAsSql, null, null, null);
    return { db, slot, version: await native.sqlite3_libversion() };
}

// The sample's query: SQLite writes the rows as one JSON text, read before sqlite3_finalize frees it.
export async function queryCatalog(native, { db, slot }) {
    await native.sqlite3_prepare_v2(db, CATALOG_QUERY, -1, slot, null);
    const query = await native.readPointerAt(slot, 0);
    await native.sqlite3_step(query);
    const json = await native.readCString(await native.sqlite3_column_text(query, 0));
    await native.sqlite3_finalize(query);
    return json;
}

// SQLite hands back one JSON array; the panel needs columns in the order the query asked for them.
export function toTable(json) {
    const rows = JSON.parse(json);
    const columns = rows.length ? Object.keys(rows[0]) : [];
    return {
        columns,
        rows: rows.map((row) => columns.map((column) => (row[column] === null ? '' : String(row[column])))),
    };
}
