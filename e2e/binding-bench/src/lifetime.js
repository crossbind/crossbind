// A real Hermes host, with a deterministic substitute for WebView delivery.
// No assumptions about when a JS engine runs its finalizers.
(function (scope, Tracked, now) {
    const page = 11;
    let response;
    scope.__host_reply = (id, text) => { response = text; };
    function send(text, owner = page) {
        response = undefined;
        scope.__crossbind_receive('life', text, owner, 'app');
        if (response === undefined) throw Error('Missing synchronous reply');
        return response;
    }
    function ask(text, owner) {
        const reply = JSON.parse(send(text, owner));
        if (reply[0]) throw Error(reply[1].message);
        return reply[1];
    }
    function count(n) {
        if (Tracked.live() !== n) throw Error('Expected ' + n + ' instances, saw ' + Tracked.live());
    }
    const create = '["new",0,["BenchTracked"],[42]]';
    const call = (id, name) => JSON.stringify(['call', id, [name], []]);
    const release = ids => JSON.stringify(['release', 0, [], [ids]]);
    function checkLifetime() {
        count(0);
        const parent = ask(create).v;
        const clone = ask(call(parent, 'clone')).v;
        const child = ask(call(parent, 'borrow')).v;
        const copy = ask(call(child, 'clone')).v;
        const other = ask(create, page + 1).v;
        count(2);
        ask(release([parent, parent, other]));
        count(2);
        if (ask(call(clone, 'read')) !== 42 || ask(call(other, 'read'), page + 1) !== 42) throw Error('Invalid clone');
        ask(release([clone]));
        count(2);
        if (ask(JSON.stringify(['get', child, ['value'], []])) !== 42) throw Error('Borrowed child lost');
        ask(release([child]));
        count(2);
        if (ask(JSON.stringify(['get', copy, ['value'], []])) !== 42) throw Error('Borrowed clone lost');
        ask(release([copy]));
        count(1);
        scope.__crossbind_gone(page + 1);
        count(0);
        const deleted = ask(create).v;
        ask(call(deleted, 'delete'));
        count(0);
        ask(release([deleted, deleted]));
        count(0);
    }
    function measure(n) {
        const samples = { direct: [], register: [], single: [], batch: [], manual: [], forget: [], gone: [] };
        const names = Object.keys(samples);
        function record(key, start, round) {
            const elapsed = (now() - start) * 1e6 / n;
            if (round >= 7) samples[key].push(elapsed);
        }
        for (let round = 0; round < 35; ++round) {
            for (let j = 0; j < names.length; ++j) {
                const key = names[(round + j) % names.length];
                const objects = [];
                if (key === 'direct') {
                    for (let i = 0; i < n; ++i) objects.push(new Tracked(i));
                    count(n);
                    const start = now();
                    for (let i = 0; i < n; ++i) objects[i].delete();
                    record(key, start, round);
                } else {
                    const begin = now();
                    for (let i = 0; i < n; ++i) objects.push(ask(create).v);
                    if (key === 'register') record(key, begin, round);
                    count(n);
                    const group = release(objects);
                    if (key === 'manual' || key === 'forget') {
                        const deletes = objects.map(id => call(id, 'delete'));
                        const start = now();
                        for (let i = 0; i < n; ++i) ask(deletes[i]);
                        if (key === 'manual') record(key, start, round);
                        count(0);
                    }
                    if (key === 'single') {
                        const messages = objects.map(id => release([id]));
                        const start = now();
                        for (let i = 0; i < n; ++i) ask(messages[i]);
                        record(key, start, round);
                    } else if (key === 'gone') {
                        const start = now();
                        scope.__crossbind_gone(page);
                        record(key, start, round);
                    } else {
                        const start = now();
                        ask(group);
                        if (key === 'batch' || key === 'forget') record(key, start, round);
                    }
                }
                count(0);
            }
        }
        return { n, samples };
    }
    checkLifetime();
    const rows = [1, 8, 64, 256].map(measure);
    checkLifetime();
    scope.__benchReport = JSON.stringify({ mode: 'sync', rows, live: Tracked.live() });
})(globalThis, globalThis.Module.BenchTracked, globalThis.__benchClock);
