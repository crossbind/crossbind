package dev.crossbind.tv;

class Probe {
    public static void main(String[] args) throws Exception {
        if (!"Expected two bytes".equals(Screenings.reply(null))
                || !"Expected two bytes".equals(Screenings.reply(new byte[1]))
                || !"510".equals(Screenings.reply(new byte[]{-1, -1}))) throw new AssertionError();
        System.out.print(Screenings.reply(System.in.readAllBytes()));
    }
}
