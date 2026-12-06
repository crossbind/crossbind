// Turbopack says nothing of the modules a build holds, whose licenses crossbind/licenses lists: `next build` under
// Turbopack stops at a page that reads them.
module.exports = function licensesUnderTurbopack() {
    throw new Error('crossbind: crossbind/licenses lists the licenses of what a build of the page holds, which Turbopack does not say: build the page with webpack, with next build --webpack or crossbind app build --webpack.');
};
