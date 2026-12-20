// One at a time, in the order they came: `line(start)` calls `start` at its turn and returns what ends that turn, or gives
// the place up before it.
export function createLine() {
    let last = Promise.resolve();
    return (start) => {
        let end;
        let isOut = false;
        const over = new Promise((resolve) => { end = resolve; });
        last = last.then(() => {
            if (!isOut) start();
            return over;
        });
        return () => {
            isOut = true;
            end();
        };
    };
}
