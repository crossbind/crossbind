import java.awt.*;
import java.awt.image.BufferedImage;
import java.io.File;
import javax.imageio.ImageIO;

// Generate both xhdpi launcher resources with the JDK already required by Gradle.
class Banner {
    public static void main(String[] args) throws Exception {
        for (boolean banner : new boolean[]{true, false}) {
            boolean watch = "wear".equals(args[1]);
            if (watch && banner) continue;
            int w = banner ? 320 : 96;
            int h = banner ? 180 : 96;
            BufferedImage image = new BufferedImage(w, h, BufferedImage.TYPE_INT_RGB);
            Graphics2D g = image.createGraphics();
            g.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
            g.setColor(new Color(0x101d2b));
            g.fillRect(0, 0, w, h);
            g.setColor(new Color(0xbdf6cd));
            g.translate(w / 2, banner ? 67 : 48);
            if (watch) g.fillOval(-32, -32, 64, 64);
            else g.fillRoundRect(-35, -25, 70, 50, 14, 14);
            g.setColor(new Color(0x101d2b));
            if (watch) {
                g.fillRect(-15, -3, 30, 6);
                g.fillRect(-3, -15, 6, 30);
            } else g.fillPolygon(new int[]{-8, -8, 14}, new int[]{-13, 13, 0}, 3);
            if (banner) {
                String title = "Offline screenings";
                g.setFont(new Font("SansSerif", Font.BOLD, 24));
                g.setColor(new Color(0xf6f4e9));
                g.drawString(title, -g.getFontMetrics().stringWidth(title) / 2, 64);
            }
            g.dispose();
            ImageIO.write(image, "png", new File(args[0], banner ? "banner.png" : "icon.png"));
        }
    }
}
