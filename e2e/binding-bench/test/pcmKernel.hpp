// Stereo PCM16LE -> mono, 1.5x gain, three-tap low-pass, saturating output.
// Each input is an independent clip (two silent samples before frame zero).
namespace bench {
inline int sample(const unsigned char *p) {
    const int value = p[0] + 256 * p[1];
    return value >= 32768 ? value - 65536 : value;
}

inline void mix(const unsigned char *src, unsigned char *dst, int frames) {
    int last = 0, previous = 0;
    for (int i = 0; i < frames; ++i) {
        const int sum = sample(src) + sample(src + 2);
        const int filtered = (sum + 2 * last + previous) * 3 / 16;
        const unsigned value = filtered < -32768 ? -32768 : filtered > 32767 ? 32767 : filtered;
        dst[0] = value & 255;
        dst[1] = (value >> 8) & 255;
        previous = last;
        last = sum;
        src += 4;
        dst += 2;
    }
}
}
