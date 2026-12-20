// What the panel's own navigation would lose, as beforeunload asks for the browser's: a page holds its question while it
// has edits the browser could not keep, and a move to an address it does not keep them on asks it first.
export function createLeaving(ask) {
    const held = new Set();
    return {
        hold: (question, keeps = () => false) => {
            const mine = { question, keeps };
            held.add(mine);
            return () => held.delete(mine);
        },
        mayLeave: (href) => [...held].every(({ keeps, question }) => keeps(href) || ask(question)),
    };
}

export const leaving = createLeaving((question) => window.confirm(question));
