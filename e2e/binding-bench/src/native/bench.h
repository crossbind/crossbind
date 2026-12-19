#pragma once
#include <atomic>
#include <chrono>
#include <vector>
#include <string>
#include <stdexcept>

inline double benchClockMs() {
    return std::chrono::duration<double, std::milli>(std::chrono::steady_clock::now().time_since_epoch()).count();
}
inline std::string benchArch() {
#if defined(__wasm32__)
    return "wasm32";
#elif defined(__aarch64__) || defined(_M_ARM64)
    return "arm64";
#elif defined(__x86_64__) || defined(_M_X64)
    return "x64";
#else
    return "unknown";
#endif
}
inline void benchNoop() {}
inline int benchAdd(int a, int b) { return a + b; }
inline int benchIdentity(int value) { return value; }
inline double benchScale(double value, double factor) { return value * factor; }
inline int benchLength(const unsigned char* bytes, int count) { return bytes ? count : 0; }
inline unsigned int benchSum(const unsigned char* bytes, int count) {
    unsigned int sum = 0;
    for (int i = 0; i < count; ++i) sum += bytes[i];
    return sum;
}
inline double benchTimedSum(const unsigned char* bytes, int count, unsigned int expected) {
    const auto begin = std::chrono::steady_clock::now();
    const auto total = benchSum(bytes, count);
    const auto end = std::chrono::steady_clock::now();
    if (total != expected) throw std::runtime_error("bench checksum");
    return std::chrono::duration<double, std::micro>(end - begin).count();
}
inline std::string benchEcho(const std::string& value) { return value; }
inline void benchFail() { throw std::runtime_error("bench failure"); }
typedef int (*BenchBinary)(int, int);
inline int benchCallback(BenchBinary fn, int a, int b) { return fn(a, b); }

class BenchCounter {
public:
    int value;
    explicit BenchCounter(int seed) : value(seed) {}
    int increment(int step) { return value += step; }
};

class BenchRect {
public:
    int x, y, width, height;
    BenchRect(int left, int top, int w, int h) : x(left), y(top), width(w), height(h) {}

    void setBounds(int left, int top, int w, int h) {
        x = left;
        y = top;
        width = w;
        height = h;
    }

    std::vector<int> bounds() const { return {x, y, width, height}; }
    std::vector<int> applyBounds(int left, int top, int w, int h) {
        setBounds(left, top, w, h);
        return bounds();
    }
};

// Count actual C++ instances independently of JS wrappers and remote IDs.
class BenchTracked {
    BenchCounter child;
    static std::atomic<int>& count() {
        static std::atomic<int> instances{0};
        return instances;
    }
public:
    explicit BenchTracked(int seed) : child(seed) { ++count(); }
    BenchTracked(const BenchTracked&) = delete;
    ~BenchTracked() { --count(); }
    int read() const { return child.value; }
    BenchCounter* borrow() { return &child; }
    static int live() { return count().load(); }
};

// All three shapes deliver the same ordered integers. The page receives
// notifications asynchronously, so these callbacks never return a value.
typedef void (*BenchOne)(int);
typedef void (*BenchFour)(int, int, int, int);
typedef void (*BenchEight)(int, int, int, int, int, int, int, int);

#ifndef SWIG
inline void checkBurst(int start, int count, int width) {
    if (start < 0 || start > 1000000 || count < 0 || count > 8192 || count % width)
        throw std::invalid_argument("invalid callback burst");
}
#endif

inline void benchEmit(BenchOne fn, int start, int count) {
    checkBurst(start, count, 1);
    if (fn) for (int i = start; i < start + count; ++i) fn(i);
}

inline void benchEmit4(BenchFour fn, int start, int count) {
    checkBurst(start, count, 4);
    if (fn) for (int i = start; i < start + count; i += 4) fn(i, i + 1, i + 2, i + 3);
}

inline void benchEmit8(BenchEight fn, int start, int count) {
    checkBurst(start, count, 8);
    if (fn) for (int i = start; i < start + count; i += 8)
        fn(i, i + 1, i + 2, i + 3, i + 4, i + 5, i + 6, i + 7);
}

#ifndef SWIG
template<class F, class Callback>
double timedBurst(F emit, Callback fn, int start, int count) {
    const auto begin = std::chrono::steady_clock::now();
    emit(fn, start, count);
    return std::chrono::duration<double, std::nano>(std::chrono::steady_clock::now() - begin).count();
}
#endif

inline double benchTimedEmit(BenchOne fn, int start, int count) {
    return timedBurst(benchEmit, fn, start, count);
}
inline double benchTimedEmit4(BenchFour fn, int start, int count) {
    return timedBurst(benchEmit4, fn, start, count);
}
inline double benchTimedEmit8(BenchEight fn, int start, int count) {
    return timedBurst(benchEmit8, fn, start, count);
}

// A synchronous visitor can request a stop before the next item.
inline int benchVisit(BenchBinary fn, int count) {
    checkBurst(0, count, 1);
    if (!fn) return 0;
    for (int i = 0; i < count; ++i) if (!fn(i, count)) return i + 1;
    return count;
}
