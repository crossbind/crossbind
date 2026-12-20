import { zipSync, strToU8 } from 'fflate';
import { listingOf } from '../../shared/listing.js';

function canvas(width, height = width) {
    const surface = document.createElement('canvas');
    surface.width = width;
    surface.height = height;
    return surface.getContext('2d');
}

const png = (ctx) => Uint8Array.from(atob(ctx.canvas.toDataURL().split(',')[1]), (c) => c.charCodeAt(0));

export async function readIcon(file) {
    if (!file || file.size > 2097152) throw new Error('Choose a square PNG under 2 MiB.');
    const header = new DataView(await file.slice(0, 24).arrayBuffer());
    if (header.byteLength !== 24 || header.getUint32(0) !== 0x89504e47 || header.getUint32(4) !== 0x0d0a1a0a
        || header.getUint32(16) !== header.getUint32(20) || header.getUint32(16) > 2048 || header.getUint32(16) < 128) {
        throw new Error('Choose a square PNG between 128 and 2048 pixels.');
    }
    return createImageBitmap(file);
}

export function brandFor(job, custom) {
    const listing = listingOf(job.files, job.name, job.number);
    const { mark, color, title, short, description, notes } = listing;
    const icon = canvas(512);
    icon.fillStyle = color;
    icon.fillRect(0, 0, 512, 512);
    if (custom) icon.drawImage(custom, 0, 0, 512, 512);
    else {
        const [r, g, b] = color.slice(1).match(/../g).map((n) => parseInt(n, 16));
        icon.fillStyle = r * 299 + g * 587 + b * 114 > 146000 ? '#142019' : '#ffffff';
        icon.font = 'bold 260px sans-serif';
        icon.textAlign = 'center';
        icon.textBaseline = 'middle';
        icon.fillText(mark, 256, 270, 316);
    }
    const icons = {};
    for (const [density, width] of Object.entries({ mdpi: 108, hdpi: 162, xhdpi: 216, xxhdpi: 324, xxxhdpi: 432 })) {
        const target = canvas(width);
        target.drawImage(icon.canvas, 0, 0, width, width);
        icons[density] = png(target);
    }
    const feature = canvas(1024, 500);
    feature.fillStyle = '#f6f7ef';
    feature.fillRect(0, 0, 1024, 500);
    feature.drawImage(icon.canvas, 96, 130, 240, 240);
    feature.fillStyle = '#142019';
    feature.font = 'bold 72px sans-serif';
    feature.textBaseline = 'middle';
    feature.fillText(title, 396, 250, 550);
    const small = canvas(192);
    small.drawImage(icon.canvas, 0, 0, 192, 192);
    return {
        icons, splash: small.canvas.toDataURL(), preview: feature.canvas,
        materials: zipSync({
            'icon.png': png(icon), 'feature.png': png(feature), 'title.txt': strToU8(title), 'short-description.txt': strToU8(short),
            'full-description.txt': strToU8(description), 'release-notes.txt': strToU8(notes),
            'revision.json': strToU8(JSON.stringify({ package: job.appId, version: job.version, source: job.digest }, null, 2)),
        }),
    };
}
