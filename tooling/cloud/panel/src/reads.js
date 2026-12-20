// The reads of the page that is shown. A newer read of it cuts an older one short and answers for it, so an action
// waiting on its own read gets the newer answer and no error; a read asked for a page no longer shown, as by an action
// that ends after its page was left, answers null and cuts nothing. `store` gets each answer that is the newest.
export function createReads(read, store) {
    let shown = null;
    let newest = null;
    const settle = (one) => (!one.isStopped && newest !== one && newest.key === one.key ? newest.answer : null);
    return {
        show(key) {
            shown = key;
        },
        stop() {
            if (!newest) return;
            newest.isStopped = true;
            newest.controller.abort();
        },
        read(key) {
            if (key !== shown) return Promise.resolve(null);
            newest?.controller.abort();
            const one = { key, controller: new AbortController() };
            const { signal } = one.controller;
            one.answer = read(key, signal).then((data) => {
                if (signal.aborted) return settle(one);
                store(key, data);
                return data;
            }, (error) => {
                if (signal.aborted) return settle(one);
                throw error;
            });
            newest = one;
            return one.answer;
        },
    };
}
