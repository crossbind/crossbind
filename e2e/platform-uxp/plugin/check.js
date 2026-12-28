module.exports = function check(addon) {
    const text = 'İzmir\0🌊';
    const results = {};
    for (const name of ['cpp', 'rust']) {
        const call = addon[name];
        if (typeof call !== 'function') throw new Error('Missing export ' + name);
        results[name] = call(text);
        if (results[name] !== '42 ' + text || call('') !== '42 ') throw new Error(name + ' failed the round trip');
    }
    return results;
};
