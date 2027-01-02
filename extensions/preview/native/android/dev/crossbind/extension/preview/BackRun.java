package dev.crossbind.extension.preview;

// The Backs in a row that leave the project no further back, with nothing of its user's between. A newer WebView, as
// 143, hands its user's touch on to the next page of the origin, so a page that opens another at each Back holds its own
// goBack() for good.
final class BackRun {
    private static final int HELD = 2;

    private int from;
    private int count;

    // Whether the Backs before this one, from this entry of the history, were as many as a page may hold.
    boolean isHeld(int entry) {
        if (count == 0 || entry < from) {
            from = entry;
            count = 0;
        }
        count += 1;
        return count > HELD;
    }

    void end() {
        count = 0;
    }
}
