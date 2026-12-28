"""The game's sounds, all made from noise and sines: assets/sounds/*.wav.

blender --background --factory-startup --python art/sounds.py
"""
import os
import wave

import numpy as np

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'sounds')
RATE = 44100
rng = np.random.default_rng(11)


def time(seconds):
    return np.arange(int(seconds * RATE)) / RATE


def noise(seconds):
    return rng.uniform(-1, 1, int(seconds * RATE))


def band(signal, low, high):
    """Keeps the frequencies between two, with soft edges."""
    spectrum = np.fft.rfft(signal)
    at = np.fft.rfftfreq(len(signal), 1 / RATE)
    spectrum *= 1 / (1 + (low / np.maximum(at, 1e-3)) ** 4) / (1 + (at / high) ** 4)
    return np.fft.irfft(spectrum, len(signal))


def falling(t, speed, rise=0.002):
    return np.clip(t / rise, 0, 1) * np.exp(-t * speed)


def ring(t, pitches, speeds, levels):
    return sum(level * np.sin(2 * np.pi * pitch * t + rng.uniform(0, 6)) * np.exp(-t * speed) for pitch, speed, level in zip(pitches, speeds, levels))


def room(signal, seconds=0.9, level=0.25):
    """The hall of a bare concrete room."""
    t = time(seconds)
    hall = band(noise(seconds), 120, 4200) * np.exp(-t * 5.5)
    size = len(signal) + len(hall)
    wet = np.fft.irfft(np.fft.rfft(signal, size) * np.fft.rfft(hall, size), size)
    out = np.zeros(size)
    out[:len(signal)] = signal
    return out + wet / max(np.abs(wet).max(), 1e-9) * np.abs(signal).max() * level


def scatter(seconds, count, make, dense=2.5):
    """Many small sounds, most of them early."""
    out = np.zeros(int((seconds + 0.6) * RATE))
    for _ in range(count):
        start = int(min(rng.exponential(seconds / dense), seconds) * RATE)
        one = make()
        out[start:start + len(one)] += one[:len(out) - start]
    return out


def chip_of_glass():
    t = time(rng.uniform(0.08, 0.3))
    base = rng.uniform(2600, 7800)
    return ring(t, [base, base * 1.51, base * 2.32], rng.uniform(18, 50, 3), [1, 0.6, 0.35]) * falling(t, 6, 0.0006) * rng.uniform(0.05, 0.5)


def lump(size):
    t = time(0.22)
    return (band(noise(0.22), 90 / size, 1500 / size) * falling(t, 26) * 1.6 + np.sin(2 * np.pi * (95 / size) * t) * falling(t, 30) * 0.7) * rng.uniform(0.3, 1)


def together(*signals):
    out = np.zeros(max(len(signal) for signal in signals))
    for signal in signals:
        out[:len(signal)] += signal
    return out


def save(name, signal, loud=0.9):
    signal = signal / np.abs(signal).max() * loud
    if name != 'still':
        end = int(0.02 * RATE)
        signal[-end:] *= np.linspace(1, 0, end)
    with wave.open(os.path.join(OUT, f'{name}.wav'), 'wb') as file:
        file.setnchannels(1)
        file.setsampwidth(2)
        file.setframerate(RATE)
        file.writeframes((np.clip(signal, -1, 1) * 32767).astype('<i2').tobytes())
    print(f'{name}: {len(signal) / RATE:.2f} s')


def main():
    os.makedirs(OUT, exist_ok=True)
    t = time(2.4)
    boom = np.sin(2 * np.pi * (34 * t + 26 / 7 * (1 - np.exp(-t * 7)))) * falling(t, 2.4) * 1.3
    crack = band(noise(2.4), 300, 9000) * falling(t, 22, 0.0005) * 1.8
    roar = band(noise(2.4), 40, 900) * falling(t, 3.2) * 2.6
    rubble = scatter(1.8, 70, lambda: lump(rng.uniform(0.6, 1.6)))[:len(t)] * 0.35
    save('blast', room(np.tanh((boom + crack + roar) * 1.5) + rubble, 1.6, 0.4))
    save('concrete', room(lump(1.0) + lump(0.6)[:int(0.22 * RATE)] * 0.5, 0.5, 0.2), 0.8)
    save('glass', together(*(chip_of_glass() for _ in range(3))), 0.5)
    t = time(0.5)
    save('shatter', room(together(band(noise(0.5), 1800, 12000) * falling(t, 16, 0.0005), scatter(1.3, 130, chip_of_glass) * 0.9), 0.7, 0.2))
    t = time(0.6)
    clay = ring(t, [820, 1370, 2210, 3300], [22, 26, 34, 40], [1, 0.7, 0.5, 0.3]) * falling(t, 7, 0.0008)
    save('vase', room(together(clay + band(noise(0.6), 700, 6000) * falling(t, 24, 0.0006), scatter(0.9, 45, chip_of_glass) * 0.5), 0.7, 0.25))
    t = time(0.5)
    save('shot', room(np.tanh(3 * (band(noise(0.5), 250, 7000) * falling(t, 34, 0.0004) + np.sin(2 * np.pi * (70 * t + 4 * (1 - np.exp(-t * 40)))) * falling(t, 18))), 0.9, 0.3))
    t = time(2.6)
    save('plate', room(ring(t, [412, 683, 1127, 1702, 2390, 3310], [1.6, 2.2, 3, 4.4, 6, 9], [1, 0.8, 0.65, 0.4, 0.3, 0.2]) + together(np.zeros(len(t)), band(noise(0.05), 1500, 9000)) * 0.8, 0.8, 0.2))
    t = time(0.7)
    save('metal', ring(t, [930, 1540, 2480, 3900], [14, 18, 24, 30], [1, 0.7, 0.5, 0.3]), 0.6)
    t = time(1.1)
    down = np.sin(2 * np.pi * (40 * t + 520 / 5 * (1 - np.exp(-t * 5)))) * falling(t, 2.6, 0.01)
    save('freeze', room(down + band(noise(1.1), 200, 2600) * np.clip(t / 0.05, 0, 1) * np.exp(-t * 5) * 0.7, 1.4, 0.5), 0.8)
    t = time(0.8)
    up = np.sin(2 * np.pi * (60 * t + 300 * t ** 3)) * np.clip(t / 0.6, 0, 1) ** 2
    save('resume', (up + band(noise(0.8), 200, 5000) * np.clip(t / 0.7, 0, 1) ** 3) * np.clip((0.8 - t) / 0.06, 0, 1), 0.7)
    t = time(0.09)
    save('click', band(noise(0.09), 400, 5000) * falling(t, 90, 0.0005) + np.sin(2 * np.pi * 180 * t) * falling(t, 60), 0.7)
    t = time(1.8)
    tones = lambda pitches, gap: sum(np.sin(2 * np.pi * pitch * np.maximum(t - i * gap, 0)) * np.exp(-np.maximum(t - i * gap, 0) * 3.4) * (t >= i * gap) for i, pitch in enumerate(pitches))
    save('win', room(tones([392, 523.25, 659.25, 784], 0.11), 1.2, 0.3), 0.6)
    save('lose', room(tones([311.1, 233.1, 174.6], 0.18), 1.2, 0.3), 0.6)
    t = time(1.0)
    save('ticks', sum(np.sin(2 * np.pi * 1100 * t) * (t >= at) * (t < at + 0.07) for at in (0, 0.33, 0.66)), 0.4)
    t = time(6)
    # Whole numbers of turns in six seconds, so that it loops without a seam.
    hum = sum(level * np.sin(2 * np.pi * round(pitch * 6) / 6 * t + turn) * (1 + 0.3 * np.sin(2 * np.pi * beat / 6 * t)) for pitch, level, turn, beat in
              ((55, 1, 0, 1), (82.5, 0.6, 1, 2), (110.3, 0.5, 2, 3), (164.8, 0.22, 3, 2), (440.2, 0.05, 4, 5), (659.6, 0.035, 5, 4)))
    save('still', hum, 0.6)


main()
