package dev.crossbind.tv;

final class Screenings {
    static { System.loadLibrary("screen"); }
    private static native long add(int left, int right);

    static String reply(byte[] data) {
        if (data == null || data.length != 2) return "Expected two bytes";
        return Long.toString(add(data[0] & 255, data[1] & 255));
    }
}
