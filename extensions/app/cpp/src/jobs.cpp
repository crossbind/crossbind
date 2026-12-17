#include "crossbind/jobs.h"
#include "crossbind_app.h"
#include "host_core.h"
#ifdef __ANDROID__
#include "android/frame_spare.h"
#endif

#include <algorithm>
#include <cmath>
#include <list>
#include <stdexcept>

namespace crossbind {

namespace {
#ifdef CROSSBIND_APP_BUFFER_BUDGET
std::atomic<std::size_t> budget{CROSSBIND_APP_BUFFER_BUDGET};
#else
std::atomic<std::size_t> budget{0};
#endif
std::atomic<std::size_t> reserved{0};
}  // namespace

struct NativeBuffer::Storage {
    std::size_t length = 0;
    Value::Bytes data;
#ifdef __ANDROID__
    bool pageInput = false;
#endif
    ~Storage() {
#ifdef __ANDROID__
        if (pageInput) app::frameSpare.offer(data, budget.load());
#endif
        Value::Bytes().swap(data);
        reserved.fetch_sub(length);
    }
};

NativeBuffer::NativeBuffer() = default;
NativeBuffer::NativeBuffer(NativeBuffer &&) noexcept = default;
NativeBuffer &NativeBuffer::operator=(NativeBuffer &&) noexcept = default;
NativeBuffer::~NativeBuffer() = default;

void NativeBuffer::configureBudget(std::size_t bytes) {
    std::size_t expected = 0;
    if (!bytes || (!budget.compare_exchange_strong(expected, bytes) && expected != bytes))
        throw std::invalid_argument("crossbind: invalid or conflicting native buffer budget");
}

std::size_t NativeBuffer::budgetBytes() { return budget.load(); }
std::size_t NativeBuffer::usedBytes() { return reserved.load(); }

NativeBuffer NativeBuffer::reserve(std::size_t bytes) {
    if (!bytes) throw std::invalid_argument("crossbind: empty native buffer");
    NativeBuffer result;
    result.storage_ = std::make_shared<Storage>();
    auto used = reserved.load();
    do {
        if (bytes > budget.load() - used) throw std::runtime_error("MEMORY_LIMIT");
    } while (!reserved.compare_exchange_weak(used, used + bytes));
#ifdef __ANDROID__
    // A spare is expendable and must never reduce capacity for live jobs.
    const auto limit = budget.load();
    if (limit / 4 >= app::FrameSpare::minimum && used + bytes > limit - limit / 4) app::frameSpare.clear();
#endif
    result.storage_->length = bytes;
    result.length_ = bytes;
    return result;
}

std::size_t NativeBuffer::size() const { return storage_ ? length_ : 0; }

std::span<std::uint8_t> NativeBuffer::bytes() {
    if (!storage_) throw std::runtime_error("BUFFER_UNAVAILABLE");
    if (storage_->data.empty()) storage_->data.resize(storage_->length);
    return {storage_->data.data() + offset_, length_};
}

Value::Bytes NativeBuffer::copy() {
    const auto view = bytes();
    return {view.begin(), view.end()};
}

void NativeBuffer::dispose() noexcept { storage_.reset(); }

NativeBuffer app::JobInput::consume(const Call &call) {
    if (!call.isFromPage()) throw std::runtime_error("BUFFER_UNAVAILABLE");
    auto input = NativeBuffer::reserve(call.options()["input"].asBytes().size());
    input.storage_->data = take(call);
#ifdef __ANDROID__
    input.storage_->pageInput = true;
#endif
    return input;
}

NativeBuffer app::JobInput::slice(const NativeBuffer &input, std::size_t offset, std::size_t length) {
    NativeBuffer item;
    item.storage_ = input.storage_;
    item.offset_ = input.offset_ + offset;
    item.length_ = length;
    return item;
}

struct JobQueue::State {
    using Flag = std::atomic<bool>;
    struct Job {
        Call call;
        BufferWork work;
        NativeBuffer input;
        std::shared_ptr<Flag> stop;
    };

    explicit State(std::size_t capacity) : limit(capacity) {}

    const std::size_t limit;
    std::mutex mutex;
    std::condition_variable ready;
    bool closed = false;
    std::vector<std::thread> workers;
    std::list<Job> waiting;
    // The last owner of the flag is the pending reply, or the worker when cancelled.
    // Only weak references live here, so delivery need not lock or call back into a dying queue.
    std::vector<std::weak_ptr<Flag>> slots;

    void cancel(const std::shared_ptr<Flag> &stop) {
        std::list<Job> removed;
        std::lock_guard lock(mutex);
        stop->store(true);
        const auto job = std::find_if(waiting.begin(), waiting.end(), [&](const Job &item) { return item.stop == stop; });
        if (job != waiting.end()) removed.splice(removed.end(), waiting, job);
        // Destroy captures after unlocking, including any Call held by the work.
    }

    void run() {
        for (;;) {
            std::list<Job> running;
            {
                std::unique_lock lock(mutex);
                ready.wait(lock, [&] { return closed || !waiting.empty(); });
                if (closed) return;
                running.splice(running.end(), waiting, waiting.begin());
            }
            Job &job = running.front();
            Value result;
            std::optional<std::string> failure;
            try {
                if (!job.stop->load()) result = job.work(std::move(job.input), *job.stop);
            } catch (const std::exception &error) {
                failure = error.what();
            } catch (...) {
                failure = "crossbind: " + job.call.name() + " failed";
            }
            job.work = {};
            job.input.dispose();
            if (job.stop->load()) failure = "QUEUE_CLOSED";
            // A page cancellation has already settled the Call. Its answer is suppressed by the host.
            app::answerJob(job.call, std::move(failure), std::move(result), std::move(job.stop));
        }
    }
};

JobQueue::JobQueue(std::size_t workers, std::size_t maxOutstanding) : state_(std::make_shared<State>(maxOutstanding)) {
    if (!workers || workers > maxOutstanding) throw std::invalid_argument("crossbind: invalid job queue limits");
    state_->workers.reserve(workers);
    try {
        for (std::size_t i = 0; i < workers; ++i) state_->workers.emplace_back([state = state_] { state->run(); });
    } catch (...) {
        close();
        for (auto &thread : state_->workers) thread.join();
        throw;
    }
}

JobQueue::~JobQueue() {
    close();
    for (auto &thread : state_->workers) {
        // A native completion can release the last owner on this worker. Its thread holds State until run returns.
        if (thread.get_id() == std::this_thread::get_id()) thread.detach();
        else thread.join();
    }
}

void JobQueue::close() {
    std::list<State::Job> removed;
    {
        std::lock_guard lock(state_->mutex);
        if (state_->closed) return;
        state_->closed = true;
        for (const auto &slot : state_->slots) {
            if (auto stop = slot.lock()) stop->store(true);
        }
        removed.swap(state_->waiting);
    }
    state_->ready.notify_all();
    for (auto &job : removed) {
        job.input.dispose();
        app::answerJob(job.call, "QUEUE_CLOSED", {}, std::move(job.stop));
    }
}

void JobQueue::submit(Call call, Work work) {
    if (!work) throw std::invalid_argument("crossbind: missing job");
    enqueue(std::move(call), nullptr, [work = std::move(work)](NativeBuffer, const auto &stop) { return work(stop); });
}

bool JobQueue::submit(Call call, NativeBuffer &&input, BufferWork work) {
    if (!work) throw std::invalid_argument("crossbind: missing job");
    if (!input.size()) {
        app::answerJob(call, "BUFFER_UNAVAILABLE", {}, {});
        return false;
    }
    return enqueue(std::move(call), &input, std::move(work));
}

bool JobQueue::enqueue(Call call, NativeBuffer *input, BufferWork work) {
    auto stop = std::make_shared<State::Flag>(false);
    call.onCancel([queue = std::weak_ptr(state_), flag = std::weak_ptr(stop)] {
        if (auto state = queue.lock()) {
            if (auto current = flag.lock()) state->cancel(current);
        }
    });
    // Construct captures outside the lock so their destructors can safely reenter the queue on failure.
    std::list<State::Job> pending;
    pending.push_back({call, std::move(work), {}, std::move(stop)});
    const char *failure = nullptr;
    {
        std::lock_guard lock(state_->mutex);
        const auto &flag = pending.front().stop;
        if (flag->load()) return false;
        std::erase_if(state_->slots, [](const auto &slot) { return slot.expired(); });
        if (state_->closed) failure = "QUEUE_CLOSED";
        else if (state_->slots.size() >= state_->limit) failure = "QUEUE_FULL";
        else {
            state_->slots.emplace_back(flag);
            if (input) pending.front().input = std::move(*input);
            state_->waiting.splice(state_->waiting.end(), pending);
            state_->ready.notify_one();
            return true;
        }
    }
    app::answerJob(call, failure, {}, {});
    return false;
}

JobQueue &appJobs() {
#ifdef CROSSBIND_APP_JOB_WORKERS
    static JobQueue queue(CROSSBIND_APP_JOB_WORKERS, CROSSBIND_APP_JOB_LIMIT);
    return queue;
#else
    throw std::logic_error("crossbind: configure app({ jobs }) to use the shared job queue");
#endif
}

namespace {
// Page calls and pageGone run on the module thread. Native invoke callers have no page and
// cannot access this table. A worker gets only the transferred buffer.
struct PageBuffer {
    uint64_t page;
    std::string operation;
    NativeBuffer input;
};
thread_local std::map<std::string, PageBuffer> pageBuffers;

auto ownedBuffer(const Call &call, const std::string &operation) {
    if (!call.isFromPage()) throw std::runtime_error("BUFFER_UNAVAILABLE");
    const auto it = pageBuffers.find(call.options()["key"].asString());
    if (it == pageBuffers.end() || it->second.page != call.page().id() || it->second.operation != operation)
        throw std::runtime_error("BUFFER_UNAVAILABLE");
    return it;
}
}  // namespace

void app::releasePageBuffers(uint64_t page) {
    std::erase_if(pageBuffers, [page](const auto &entry) { return entry.second.page == page; });
}

void registerBufferJob(Registry &registry, const std::string &name, JobQueue::BufferWork work) {
    if (!work) throw std::invalid_argument("crossbind: missing buffer job");
    registry.function(name + ".open", [name](Call call) {
        auto input = app::JobInput::consume(call);
        const auto key = app::randomToken();
        auto [it, created] = pageBuffers.emplace(key, PageBuffer{call.page().id(), name, std::move(input)});
        if (!created) return call.reject("BUFFER_UNAVAILABLE");
        try {
            call.resolve(key);
        } catch (...) {
            pageBuffers.erase(it);
            throw;
        }
    });
    registry.function(name + ".copy", [name](Call call) {
        call.resolve(ownedBuffer(call, name)->second.input.copy());
    });
    registry.function(name + ".dispose", [name](Call call) {
        pageBuffers.erase(ownedBuffer(call, name));
        call.resolve();
    });
    registry.function(name + ".available", [name](Call call) {
        call.resolve(ownedBuffer(call, name)->second.input.size() != 0);
    });
    registry.function(name + ".run", [work](Call call) {
        auto input = app::JobInput::consume(call);
        appJobs().submit(call, std::move(input), work);
    });
    registry.function(name + ".batch", [work](Call call) {
        if (!call.isFromPage()) return call.reject("BUFFER_UNAVAILABLE");
        auto remaining = call.options()["input"].asBytes().size();
        const auto &sizes = call.options()["lengths"].asArray();
        if (sizes.empty() || sizes.size() > remaining) return call.reject("INVALID_BATCH");
        std::vector<std::size_t> lengths;
        lengths.reserve(sizes.size());
        for (const auto &value : sizes) {
            if (!value.isNumber()) return call.reject("INVALID_BATCH");
            const auto n = value.asNumber();
            if (!(n >= 1 && n <= remaining && std::floor(n) == n)) return call.reject("INVALID_BATCH");
            lengths.push_back(static_cast<std::size_t>(n));
            remaining -= lengths.back();
        }
        if (remaining) return call.reject("INVALID_BATCH");
        auto input = app::JobInput::consume(call);
        appJobs().submit(call, std::move(input),
            [work, lengths = std::move(lengths)](NativeBuffer batch, const std::atomic<bool> &stop) -> Value {
                Value::Array results;
                results.reserve(lengths.size());
                std::size_t offset = 0;
                for (auto length : lengths) {
                    if (stop.load()) return {};
                    results.push_back(work(app::JobInput::slice(batch, offset, length), stop));
                    offset += length;
                }
                return results;
            });
    });
    registry.function(name + ".move", [name, work = std::move(work)](Call call) {
        const auto it = ownedBuffer(call, name);
        const bool accepted = appJobs().submit(call, std::move(it->second.input),
            [call, work](NativeBuffer input, const std::atomic<bool> &stop) {
                call.send("moved");
                return work(std::move(input), stop);
            });
        if (accepted) pageBuffers.erase(it);
    });
}

}  // namespace crossbind
