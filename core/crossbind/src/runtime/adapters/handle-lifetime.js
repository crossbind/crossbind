// App pages have separate ID tables but can share one JS object. Workers
// have one table each. Keep the wrapper count separate from embind's count
// of clones, which may also include handles never exported to a client.
// `destroy` can answer with a promise, for a destructor that waits; what depends on it then does too.
export function createHandleLifetime({ destroy = (value) => value.delete() } = {}) {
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
        if (moduleObjects.has(value) || holders.has(value)) return undefined;
        const record = value.$$;
        if (!record) return undefined;
        const count = record.count;
        const freed = (record.smartPtr || count?.owned) && !value.isDeleted() ? destroy(value) : undefined;
        if (!count?.owner) return freed;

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
        if (count.value > (group?.size ?? (deleted ? 0 : 1))) return freed;
        retired.delete(count);
        const { owner } = count;
        count.owner = undefined;
        // An intermediate owner can itself point into a parent object.
        return freed ? freed.then(() => freeIfOwned(owner)) : freeIfOwned(owner);
    }

    function letGo(value) {
        const left = holders.get(value) - 1;
        if (left) {
            holders.set(value, left);
            return undefined;
        }
        holders.delete(value);
        return freeIfOwned(value);
    }

    // The objects a call was made with stay until it ends, also when their page lets go of them meanwhile.
    function holdDuring(result, values) {
        if (!(result instanceof Promise)) return result;
        const held = values.flat().filter((value) => holders.has(value));
        if (!held.length) return result;
        held.forEach((value) => holders.set(value, holders.get(value) + 1));
        return result.finally(() => Promise.all(held.map(letGo)));
    }

    function release(table, ids, closing = false) {
        let failed = false;
        let firstError;
        const waiting = [];
        for (const entry of ids) {
            const value = closing ? entry : table.get(entry);
            if (value === undefined) continue;
            if (!closing) table.delete(entry);
            // A failed destructor must not strand the rest of this batch,
            // especially when there will be no next request from this page.
            try {
                const freed = letGo(value);
                if (freed) waiting.push(freed);
            } catch (error) {
                if (!failed) firstError = error;
                failed = true;
            }
        }
        if (closing) table.clear();
        if (failed) throw firstError;
        return waiting.length ? Promise.all(waiting) : undefined;
    }

    // The page has already been detached. Drain its values without copying
    // all IDs or looking each up again.
    const close = table => release(table, table.values(), true);
    return { moduleObjects, register, release, close, freeIfOwned, holdDuring };
}
