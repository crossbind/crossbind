// App pages have separate ID tables but can share one JS object. Workers
// have one table each. Keep the wrapper count separate from embind's count
// of clones, which may also include handles never exported to a client.
export function createHandleLifetime() {
    const moduleObjects = new WeakSet();
    const holders = new WeakMap();
    const retired = new WeakMap();

    function register(table, id, value) {
        table.set(id, value);
        holders.set(value, (holders.get(value) ?? 0) + 1);
        // A library can expose the same borrowed wrapper again.
        const group = retired.get(value.$$?.count);
        if (group?.handles.delete(value)) group.size--;
        return id;
    }

    function freeIfOwned(value) {
        if (moduleObjects.has(value) || holders.has(value)) return;
        const record = value.$$;
        if (!record) return;
        const count = record.count;
        if ((record.smartPtr || count?.owned) && !value.isDeleted()) value.delete();
        if (!count?.owner) return;

        // Never delete a raw pointer to a member. Its wrappers therefore
        // don't decrement embind's count. Remember which ones went away
        // without retaining them or changing the library's pointer state.
        let group = retired.get(count);
        const deleted = value.isDeleted();
        if (!deleted && count.value > 1) {
            if (!group) {
                group = { handles: new WeakSet(), size: 0 };
                retired.set(count, group);
            }
            if (!group.handles.has(value)) {
                group.handles.add(value);
                group.size++;
            }
        }
        if (count.value > (group?.size ?? (deleted ? 0 : 1))) return;
        retired.delete(count);
        const { owner } = count;
        count.owner = undefined;
        // An intermediate owner can itself point into a parent object.
        freeIfOwned(owner);
    }

    function release(table, ids, closing = false) {
        let failed = false;
        let firstError;
        for (const entry of ids) {
            const value = closing ? entry : table.get(entry);
            if (value === undefined) continue;
            if (!closing) table.delete(entry);
            const left = holders.get(value) - 1;
            if (left) {
                holders.set(value, left);
                continue;
            }
            holders.delete(value);
            // A failed destructor must not strand the rest of this batch,
            // especially when there will be no next request from this page.
            try {
                freeIfOwned(value);
            } catch (error) {
                if (!failed) firstError = error;
                failed = true;
            }
        }
        if (closing) table.clear();
        if (failed) throw firstError;
    }

    // The page has already been detached. Drain its values without copying
    // all IDs or looking each up again.
    const close = table => release(table, table.values(), true);
    return { moduleObjects, register, release, close, freeIfOwned };
}
