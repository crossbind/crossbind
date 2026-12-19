#include "crossbind/jobs.h"
#include "../src/native/bench.h"
#include "../test/pcmKernel.hpp"
#include <cmath>
#ifdef _WIN32
#include <windows.h>
#include <psapi.h>
#endif
#if defined(__APPLE__) || defined(__linux__)
#include <sys/resource.h>
#ifdef __APPLE__
#include <mach/mach.h>
#include <malloc/malloc.h>
#else
#include <fstream>
#include <malloc.h>
#include <unistd.h>
#ifdef __GLIBC__
#include "glibc-usage.h"
#endif
#endif
#endif
#ifdef __ANDROID__
#include <android/log.h>
#endif

namespace {
using namespace crossbind;
using Clock = std::chrono::steady_clock;
double us(Clock::time_point a, Clock::time_point b) {
    return std::chrono::duration<double, std::micro>(b - a).count();
}
// Fixture-local identifiers, never OS thread IDs or page data.
int threadTag() {
    static std::atomic<int> next{0};
    static thread_local int tag = ++next;
    return tag;
}

#if defined(_WIN32)
// Only inspect the default heap. Other process heaps can disappear during
// enumeration, and the working set also includes memory outside the allocator.
struct DefaultHeap {
    DWORD cb;
    SIZE_T allocated, committed, reserved, maximum;
};
bool defaultHeapBytes(double &bytes, const char *&method) {
    HANDLE heap = GetProcessHeap();
    if (!heap) return false;
    // Some MinGW SDKs lack the HeapSummary declaration and import.
    using Summary = BOOL (WINAPI *)(HANDLE, DWORD, DefaultHeap *);
    static auto summary = reinterpret_cast<Summary>(GetProcAddress(GetModuleHandleW(L"kernel32.dll"), "HeapSummary"));
    DefaultHeap info{};
    info.cb = sizeof(info);
    if (summary && summary(heap, 0, &info) && info.allocated > 0) {
        bytes = double(info.allocated);
        method = "HeapSummary";
        return true;
    }
    // Fallback for older runtimes. Do not allocate or call the bridge while locked.
    PROCESS_HEAP_ENTRY entry{};
    SIZE_T sum = 0;
    if (!HeapLock(heap)) return false;
    while (HeapWalk(heap, &entry)) {
        if (entry.wFlags & PROCESS_HEAP_ENTRY_BUSY) sum += entry.cbData;
    }
    const auto status = GetLastError();
    if (!HeapUnlock(heap) || status != ERROR_NO_MORE_ITEMS || !sum) return false;
    bytes = double(sum);
    method = "HeapWalk";
    return true;
}
void usage(Call call) {
    FILETIME start{}, exit{}, kernel{}, user{};
    PROCESS_MEMORY_COUNTERS memory{};
    memory.cb = sizeof(memory);
    auto process = GetCurrentProcess();
    if (!GetProcessTimes(process, &start, &exit, &kernel, &user) ||
        !GetProcessMemoryInfo(process, &memory, sizeof(memory))) return call.reject("Missing Windows process counters");
    const auto micros = [](FILETIME value) {
        return (double(value.dwHighDateTime) * 4294967296.0 + value.dwLowDateTime) / 10.0;
    };
    Value inUse, source;
    if (call.options()["defaultHeap"].asBool(false)) {
        double bytes = 0;
        const char *method = nullptr;
        if (defaultHeapBytes(bytes, method)) {
            inUse = bytes;
            source = method;
        }
    }
    call.resolve(Value::Object{{"userUs", micros(user)}, {"systemUs", micros(kernel)},
        {"peakBytes", double(memory.PeakWorkingSetSize)}, {"residentBytes", double(memory.WorkingSetSize)},
        {"defaultHeapMethod", source}, {"allocatorInUseBytes", inUse}, {"reservedBytes", double(NativeBuffer::usedBytes())}});
}
#elif defined(__APPLE__) || defined(__linux__)
// Cumulative process CPU and lifetime high water mark. A WebView renderer
// process is outside these counters, as are allocations in its JS heap.
void usage(Call call) {
    rusage stats{};
    if (getrusage(RUSAGE_SELF, &stats)) return call.reject("getrusage failed");
    auto micros = [](timeval t) { return double(t.tv_sec) * 1e6 + t.tv_usec; };
    double peak = double(stats.ru_maxrss);
    Value resident, inUse;
#ifdef __APPLE__
    mach_task_basic_info_data_t info{};
    mach_msg_type_number_t count = MACH_TASK_BASIC_INFO_COUNT;
    if (task_info(mach_task_self(), MACH_TASK_BASIC_INFO, reinterpret_cast<task_info_t>(&info), &count) == KERN_SUCCESS)
        resident = double(info.resident_size);
    malloc_statistics_t heap{};
    malloc_zone_statistics(nullptr, &heap);
    inUse = double(heap.size_in_use);
#else
    peak *= 1024;
    const long pageSize = sysconf(_SC_PAGESIZE);
    unsigned long long pages = 0, rss = 0;
    if (pageSize > 0 && std::ifstream("/proc/self/statm") >> pages >> rss)
        resident = double(rss) * pageSize;
#if defined(__ANDROID__)
    inUse = double(mallinfo().uordblks);
#elif defined(__GLIBC__)
    if (auto bytes = glibcInUse()) inUse = double(*bytes);
#endif
#endif
    call.resolve(Value::Object{{"userUs", micros(stats.ru_utime)}, {"systemUs", micros(stats.ru_stime)},
        {"peakBytes", peak}, {"residentBytes", resident}, {"allocatorInUseBytes", inUse},
        {"reservedBytes", double(NativeBuffer::usedBytes())}});
}
#endif

// Count only instrumented submissions that have not entered their work yet.
// A rejected or cancelled job drops the last capture without running it.
struct Waiting {
    static inline std::atomic<int> count{0};
    const int ahead = count.fetch_add(1);
    bool waiting = true;
    void enter() { if (waiting) { waiting = false; --count; } }
    ~Waiting() { enter(); }
};

int number(const Value &value) {
    const double n = value.asNumber();
    if (n < -1000000 || n > 1000000 || n != std::floor(n)) throw std::invalid_argument("bench integer");
    return int(n);
}
}

#ifdef __APPLE__
void registerBenchInput(crossbind::Registry &);
#endif

void crossbind_extension_benchprobe(crossbind::Registry &registry) {
#if defined(__APPLE__) || defined(__linux__) || defined(_WIN32)
    registry.function("benchprobe.usage", usage);
#endif
#ifdef __APPLE__
    registerBenchInput(registry);
#endif
#ifdef __ANDROID__
    registry.function("benchprobe.input", [](Call call) {
        crossbind::android::callJava("benchprobe", "input", std::move(call));
    });
    registry.function("benchprobe.queue", [](Call call) {
        const auto page = call.page();
        const auto action = call.options()["action"].asString("");
        const bool ordered = action == "watch" || action == "mark" || action == "ack";
        const auto key = std::to_string(page.windowId()) + ":" + std::to_string(page.id());
        crossbind::android::callJava("benchprobe", (ordered ? "ordered:" : "regular:") + key, std::move(call));
    });
    // Android release WebViews do not forward console messages. Use bounded
    // chunks for this private benchmark's synthetic numerical report only.
    registry.function("benchprobe.report", [](Call call) {
        const auto &line = call.options()["line"].asString();
        if (line.size() > 3200 || line.find_first_of("\r\n") != std::string::npos)
            return call.reject("Invalid result chunk");
        __android_log_print(ANDROID_LOG_INFO, "CBBench", "%s", line.c_str());
        call.resolve();
    });
#endif
    registry.function("benchprobe.retained", [](Call call) {
        static const Value retained(Value::Bytes(4096, 51));
        call.resolve(retained);
    });
    registry.function("benchprobe.join", [](Call call) {
        const auto &parts = call.options()["parts"].asArray();
        if (parts.empty() || parts.size() > 2) return call.reject("bench part count");
        Value::Bytes output;
        for (const auto &part : parts) {
            const auto &bytes = part.asBytes();
            if (bytes.size() > 8388608) return call.reject("bench part size");
            output.insert(output.end(), bytes.begin(), bytes.end());
        }
        call.resolve(std::move(output));
    });
    registry.function("benchprobe.bytes", [](Call call) {
        const double size = call.options()["size"].asNumber();
        if (size < 1 || size > 8388608 || size != std::floor(size)) return call.reject("bench buffer size");
        call.resolve(Value::Bytes(static_cast<size_t>(size), 37));
    });
    for (bool queued : {false, true}) {
        registry.function(queued ? "benchprobe.job" : "benchprobe.add", [queued](Call call) {
            auto start = Clock::now();
            const auto &opts = call.options();
            int a = number(opts["a"]), b = number(opts["b"]);
            int id = opts["id"].isNull() ? 0 : number(opts["id"]);
            const auto pending = queued && id ? std::make_shared<Waiting>() : nullptr;
            const int entryThread = id ? threadTag() : 0;
            auto ready = Clock::now();
            auto work = [=](const std::atomic<bool> &) -> Value {
                if (!id) return double(benchAdd(a, b));
                if (pending) pending->enter();
                const auto begin = Clock::now();
                int result = benchAdd(a, b);
                const auto end = Clock::now();
                return Value::Object{{"id", double(id)}, {"result", double(result)},
                                     {"entryThread", entryThread}, {"thread", threadTag()},
                                     {"waiting", pending ? pending->ahead : 0},
                                     {"startMs", us(Clock::time_point{}, start) / 1000}, {"entryUs", us(start, ready)},
                                     {"dispatchUs", us(ready, begin)}, {"bodyUs", us(begin, end)}};
            };
            if (queued) appJobs().submit(call, work);
            else call.resolve(work(std::atomic<bool>{false}));
        });
    }
    // Test-only bulk calls. Bound the work and validate each pair with the
    // scalar route's conversion. Never dispatch user-supplied method names.
    for (bool flat : {false, true}) {
        registry.function(flat ? "benchprobe.addFlat" : "benchprobe.addMany", [flat](Call call) {
            const auto &items = call.options()["items"].asArray();
            const size_t stride = flat ? 2 : 1;
            if (items.empty() || items.size() > 8 * stride || items.size() % stride)
                return call.reject("bench group size");
            Value::Array results;
            results.reserve(items.size() / stride);
            for (size_t i = 0; i < items.size(); i += stride) {
                int a = number(flat ? items[i] : items[i]["a"]);
                int b = number(flat ? items[i + 1] : items[i]["b"]);
                results.emplace_back(benchAdd(a, b));
            }
            call.resolve(std::move(results));
        });
    }
    registry.function("benchprobe.event", [](Call call) {
        call.send(double(benchAdd(number(call.options()["a"]), number(call.options()["b"]))));
        call.resolve();
    });
    registerBufferJob(registry, "benchprobe.echo", [](NativeBuffer input, const auto &stop) -> Value {
        if (stop.load()) return {};
        if (input.size() > 8388608) throw std::invalid_argument("invalid echo size");
        return input.copy();
    });
    // Uneven, empty and mixed replies at the binary batch threshold.
    registerBufferJob(registry, "benchprobe.parts", [](NativeBuffer input, const auto &) -> Value {
        const auto bytes = input.bytes();
        if (bytes.size() != 3) throw std::invalid_argument("invalid part");
        if (bytes[2] == 255) return "text";
        return Value::Bytes(bytes[0] + 256 * bytes[1], bytes[2]);
    });
    for (int frames : {128, 4096}) {
        registerBufferJob(registry, "benchprobe.pcm" + std::to_string(frames),
            [frames](NativeBuffer input, const auto &stop) -> Value {
                const auto bytes = input.bytes();
                const auto stride = static_cast<size_t>(frames) * 4;
                if (bytes.empty() || bytes.size() % stride || bytes.size() > 8 * stride)
                    throw std::invalid_argument("invalid PCM group");
                Value::Bytes result(bytes.size() / 2);
                for (size_t pos = 0; pos < bytes.size(); pos += stride) {
                    if (stop.load()) return {};
                    bench::mix(bytes.data() + pos, result.data() + pos / 2, frames);
                }
                return result;
            });
    }
    registerBufferJob(registry, "benchprobe.sum", [](NativeBuffer input, const auto &stop) -> Value {
        if (stop.load()) return {};
        const auto bytes = input.bytes();
        if (bytes.size() > 16777216) throw std::invalid_argument("bench size");
        return double(benchSum(bytes.data(), int(bytes.size())));
    });
}
