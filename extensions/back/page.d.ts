export declare const back: {
    /**
     * Takes Android's Back for the page: each Back calls `listener`, the newest taker's alone, and does nothing else,
     * until the function it resolves with lets go; but one while the keyboard shows, which takes the keyboard down.
     * Where a platform has no Back it takes nothing and never calls it.
     */
    take(listener: () => void): Promise<() => void>;
};
