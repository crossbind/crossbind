package dev.crossbind.wear;

final class Counter {
    static { System.loadLibrary("screen"); }
    static native int step(int laps, int delta);
}
