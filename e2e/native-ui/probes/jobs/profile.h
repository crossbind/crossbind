#pragma once

#include "crossbind/jobs.h"

#include <chrono>
#include <cstdio>
#include <stdexcept>
#include <thread>
#ifdef __APPLE__
#include <mach/mach.h>
#elif defined(__ANDROID__)
#include <android/log.h>
#elif defined(_WIN32)
#include <windows.h>
#include <psapi.h>
#endif

namespace jobprofile {
using namespace std::chrono_literals;
using namespace crossbind;

inline std::atomic<bool> active{false};
inline std::atomic<bool> measuring{false};

inline void record(const std::string &line) {
    const auto ms = std::chrono::duration_cast<std::chrono::milliseconds>(
        std::chrono::steady_clock::now().time_since_epoch()).count();
#ifndef __ANDROID__
    std::printf("CBPROFILE %lld %s\n", static_cast<long long>(ms), line.c_str());
    std::fflush(stdout);
#else
    __android_log_print(ANDROID_LOG_INFO, "CBJobs", "CBPROFILE %lld %s", static_cast<long long>(ms), line.c_str());
#endif
}

// The RSS of the host process excludes any separate browser renderer process.
inline Value sample() {
    double rss = 0, peak = 0;
#ifdef __APPLE__
    mach_task_basic_info info{};
    mach_msg_type_number_t count = MACH_TASK_BASIC_INFO_COUNT;
    if (task_info(mach_task_self(), MACH_TASK_BASIC_INFO, reinterpret_cast<task_info_t>(&info), &count) != KERN_SUCCESS)
        throw std::runtime_error("task_info failed");
    rss = double(info.resident_size);
    peak = double(info.resident_size_max);
#elif defined(_WIN32)
    PROCESS_MEMORY_COUNTERS info{};
    if (!GetProcessMemoryInfo(GetCurrentProcess(), &info, sizeof(info)))
        throw std::runtime_error("process memory unreadable");
    rss = double(info.WorkingSetSize);
    peak = double(info.PeakWorkingSetSize);
#else
    auto file = std::unique_ptr<FILE, decltype(&fclose)>(fopen("/proc/self/status", "r"), fclose);
    if (!file) throw std::runtime_error("process status missing");
    char line[256];
    while (fgets(line, sizeof(line), file.get())) {
        long kb;
        if (sscanf(line, "VmRSS: %ld kB", &kb) == 1) rss = kb * 1024.;
        if (sscanf(line, "VmHWM: %ld kB", &kb) == 1) peak = kb * 1024.;
    }
#endif
    if (!rss || !peak) throw std::runtime_error("process memory unreadable");
    return Value::Object{{"rss", rss}, {"peak", peak}, {"used", double(NativeBuffer::usedBytes())}, {"active", active.load()}};
}

inline void install(Registry &registry) {
    registry.onActive([](bool current) {
        active.store(current);
        if (measuring.load()) record(current ? "active" : "inactive");
    });
    registry.function("jobprobe.sample", [](Call call) { call.resolve(sample()); });
    registry.function("jobprobe.record", [](Call call) {
        const auto &text = call.options()["text"].asString();
        if (text == "watch") measuring.store(true);
        record(text);
        call.resolve();
    });
    registry.function("jobprobe.park", [](Call call) {
        const auto id = call.options()["id"].asNumber();
        if (id != 1 && id != 2 && id != 3) return call.reject("unexpected job");
        const auto name = std::to_string(int(id));
        // Two running jobs prevent the third from starting until after the app goes inactive.
        bool accepted = appJobs().submit(call, NativeBuffer::reserve(1024 * 1024),
            [call, name](NativeBuffer input, const std::atomic<bool> &cancelled) -> Value {
                input.bytes()[0] = 42;
                record("start " + name + (active.load() ? " foreground" : " inactive"));
                call.send("started");
                if (name != "3") {
                    const auto deadline = std::chrono::steady_clock::now() + 20s;
                    while (active.load() && !cancelled.load()) {
                        if (std::chrono::steady_clock::now() > deadline) throw std::runtime_error("never inactive");
                        std::this_thread::sleep_for(10ms);
                    }
                    for (int i = 0; i < 150 && !cancelled.load(); ++i) std::this_thread::sleep_for(10ms);
                }
                if (cancelled.load()) return {};
                record("end " + name + (active.load() ? " foreground" : " inactive"));
                return name;
            });
        if (accepted && id == 3) call.send("queued");
    });
}
}  // namespace jobprofile
