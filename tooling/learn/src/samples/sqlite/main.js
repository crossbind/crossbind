import {
    initNative, sqlite3_libversion, sqlite3_open, sqlite3_exec,
    sqlite3_prepare_v2, sqlite3_step, sqlite3_column_text,
    sqlite3_finalize, allocPointer, readPointerAt, readCString,
} from '@crossbind/extension-sqlite3/sqlite3.h';
import { catalogAsSql } from './catalog.js';

await initNative();
console.log('SQLite', await sqlite3_libversion());

// sqlite3_open and sqlite3_prepare_v2 return handles through a slot.
const slot = await allocPointer(1);
await sqlite3_open(':memory:', slot);
const db = await readPointerAt(slot, 0);
await sqlite3_exec(db, catalogAsSql, null, null, null);

await sqlite3_prepare_v2(db, `
select json_group_array(json_object(
    'category', category, 'libraries', libraries, 'names', names
) order by libraries desc, category)
from (select category, count(*) as libraries,
             group_concat(name, ', ') as names
      from libraries group by category);
`, -1, slot, null);
const query = await readPointerAt(slot, 0);
await sqlite3_step(query);
const json = await readCString(await sqlite3_column_text(query, 0));
await sqlite3_finalize(query);

for (const { category, libraries, names } of JSON.parse(json)) {
    console.log(`${category}: ${libraries} (${names})`);
}
