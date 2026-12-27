// The app's icon, as Android's and the store's: its picture, or its mark on its color. The page that draws it may hold
// this function's text alone, so it uses nothing from outside.
export function drawIcon(document, { mark, color }, picture) {
    const surface = document.createElement('canvas');
    surface.width = 512;
    surface.height = 512;
    const icon = surface.getContext('2d');
    icon.fillStyle = color;
    icon.fillRect(0, 0, 512, 512);
    if (picture) {
        icon.drawImage(picture, 0, 0, 512, 512);
        return surface;
    }
    const [r, g, b] = color.slice(1).match(/../g).map((n) => parseInt(n, 16));
    icon.fillStyle = r * 299 + g * 587 + b * 114 > 146000 ? '#142019' : '#ffffff';
    icon.font = 'bold 260px sans-serif';
    icon.textAlign = 'center';
    icon.textBaseline = 'middle';
    icon.fillText(mark, 256, 270, 316);
    return surface;
}
