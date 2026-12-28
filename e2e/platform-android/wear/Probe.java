package dev.crossbind.wear;

class Probe {
    public static void main(String[] args) throws InterruptedException {
        for (int start : new int[]{0, 98}) {
            int[] result = {start};
            Thread worker = new Thread(() -> {
                result[0] = Counter.step(result[0], 0);
                for (int i = 0; i < 3; i++) result[0] = Counter.step(result[0], 1);
            });
            worker.start();
            worker.join();
            if (result[0] != (start + 3) % 100) throw new AssertionError();
        }
        try {
            Counter.step(100, 1);
            throw new AssertionError("Bad lap count accepted");
        } catch (IllegalArgumentException expected) {
            System.out.println("PASS Java → JNI → Hermes → C++");
        }
    }
}
