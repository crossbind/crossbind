#include "crossbind/jobs.h"
#include "profile.h"

#include <atomic>
#include <chrono>
#include <stdexcept>
#include <thread>

#ifdef __APPLE__
#include <TargetConditionals.h>
#if TARGET_OS_IOS
void installJobFrames(crossbind::Registry &registry);
#endif
#endif

namespace {

std::atomic<int> stoppedHolds{0};
std::atomic<int> removedSums{0};

crossbind::JobQueue &queue() {
    return crossbind::appJobs();
}

crossbind::Value sumBytes(std::span<const std::uint8_t> bytes, const std::atomic<bool> &stop) {
    double sum = 0;
    for (auto byte : bytes) {
        if (stop.load()) return {};
        sum += byte;
    }
    return sum;
}

}  // namespace

void crossbind_extension_jobprobe(crossbind::Registry &registry) {
    jobprofile::install(registry);
#if defined(__APPLE__) && TARGET_OS_IOS
    installJobFrames(registry);
#elif defined(__ANDROID__)
    for (const char *method : {"imagesReady", "startFrames", "endFrames", "resources"}) {
        registry.function(std::string("jobprobe.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("jobprobe", method, std::move(call));
        });
    }
#endif
    // Same queue and payload as jobprobe.bytes, without scanning the input.
    crossbind::registerBufferJob(registry, "jobprobe.length", [](crossbind::NativeBuffer input, const auto &) -> crossbind::Value {
        return double(input.bytes().size());
    });
    crossbind::registerBufferJob(registry, "jobprobe.echo", [](crossbind::NativeBuffer input, const auto &) -> crossbind::Value {
        return input.copy();
    });
    registry.function("jobprobe.budget", [](crossbind::Call call) {
        call.resolve(double(crossbind::NativeBuffer::budgetBytes()));
    });
    crossbind::registerBufferJob(registry, "jobprobe.fail", [](crossbind::NativeBuffer, const auto &) -> crossbind::Value {
        throw std::runtime_error("worker failed");
    });
    registry.function("jobprobe.used", [](crossbind::Call call) {
        call.resolve(double(crossbind::NativeBuffer::usedBytes()));
    });
    crossbind::registerBufferJob(registry, "jobprobe.bytes", [](crossbind::NativeBuffer input, const std::atomic<bool> &stop) -> crossbind::Value {
        return sumBytes(input.bytes(), stop);
    });
    // Keep the decoded bytes alive through the immutable Value. The unmaterialized
    // reservation charges the same budget without allocating a second byte array.
    registry.function("jobprobe.timed.run", [](crossbind::Call call) {
        using Clock = std::chrono::steady_clock;
        using Millis = std::chrono::duration<double, std::milli>;
        const auto entered = Clock::now();
        if (!call.isFromPage()) return call.reject("BUFFER_UNAVAILABLE");
        const auto input = call.options()["input"];
        auto reservation = crossbind::NativeBuffer::reserve(input.asBytes().size());
        const auto submitted = Clock::now();
        queue().submit(call, std::move(reservation),
            [input, entered, submitted](crossbind::NativeBuffer, const std::atomic<bool> &stop) -> crossbind::Value {
                const auto started = Clock::now();
                const auto sum = sumBytes(input.asBytes(), stop);
                const auto finished = Clock::now();
                return crossbind::Value::Array{sum, Millis(submitted - entered).count(),
                    Millis(started - submitted).count(), Millis(finished - started).count()};
            });
    });
    registry.function("jobprobe.stopped", [](crossbind::Call call) {
        call.resolve(double(stoppedHolds.load()));
    });
    registry.function("jobprobe.hold", [](crossbind::Call call) {
        queue().submit(call, [call](const std::atomic<bool> &cancelled) -> crossbind::Value {
            using namespace std::chrono_literals;
            const auto until = std::chrono::steady_clock::now() + 5s;
            // Charge the budget without allocating or sending a large payload.
            crossbind::NativeBuffer held;
            if (call.options()["reserve"].asBool(false))
                held = crossbind::NativeBuffer::reserve(crossbind::NativeBuffer::budgetBytes() - 1);
            call.send("started");
            while (!cancelled.load()) {
                if (std::chrono::steady_clock::now() >= until) throw std::runtime_error("worker did not receive cancellation");
                std::this_thread::sleep_for(1ms);
            }
            held.dispose();
            ++stoppedHolds;
            return {};
        });
    });
    registry.function("jobprobe.removed", [](crossbind::Call call) {
        call.resolve(double(removedSums.load()));
    });
    registry.function("jobprobe.sum", [](crossbind::Call call) {
        const auto numbers = call.options()["numbers"];
        queue().submit(call, [numbers](const std::atomic<bool> &cancelled) -> crossbind::Value {
            double total = 0;
            for (const auto &number : numbers.asArray()) {
                if (cancelled.load()) return {};
                if (!number.isNumber()) throw std::invalid_argument("expected a number");
                total += number.asNumber();
            }
            return total;
        });
        // The test holds all workers while waiting for confirmation that a job entered the queue.
        if (call.options()["observe"].asBool(false)) {
            // Registered after JobQueue's callback, so the waiting job is gone.
            call.onCancel([] { ++removedSums; });
            call.send("queued");
        }
    });
    registry.function("jobprobe.restricted", {"other"}, [](crossbind::Call call) {
        queue().submit(call, [](const auto &) { return crossbind::Value("unexpected"); });
    });
}
