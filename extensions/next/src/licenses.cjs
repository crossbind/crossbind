// Turbopack says nothing of the modules a build holds, whose licenses crossbind/licenses lists: `next build` under
// Turbopack stops at a page that reads them.
module.exports = function licensesUnderTurbopack() {
    const command = process.env.CROSSBIND_PAGE ? 'crossbind build -- --webpack' : 'crossbind app build --webpack';
    throw new Error('crossbind: crossbind/licenses lists the licenses of what a build of the page holds, which Turbopack does not say: build the page with webpack, with next build --webpack or ' + command + '.');
};
