// The one object under the words today's inside of a store still uses.
export const inside = (context) => ({
    ...context, workDir: context.work, isGuided: Boolean(context.terminal), openUrl: context.terminal?.open,
    ask: context.terminal?.ask, askYesNo: context.terminal?.askYesNo, askHidden: context.terminal?.askHidden,
});
