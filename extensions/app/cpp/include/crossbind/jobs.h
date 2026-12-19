#pragma once

#include "crossbind/extension.h"

#include <atomic>
#include <span>

namespace crossbind {

// One reservation, owned by one native caller or job. The host links one budget across all
// extensions and queues. JS copies and allocations inside third-party libraries are separate.
class NativeBuffer {
public:
    // Set once at app startup. Repeating the same limit is harmless. Unconfigured means no capacity.
    static void configureBudget(std::size_t bytes);
    static std::size_t budgetBytes();
    static std::size_t usedBytes();

    // Reserve before admission. The first access to bytes materializes zeroed storage on the
    // calling thread so a large allocation can be deferred until the worker needs it.
    static NativeBuffer reserve(std::size_t bytes);
    NativeBuffer();
    NativeBuffer(NativeBuffer &&) noexcept;
    NativeBuffer &operator=(NativeBuffer &&) noexcept;
    ~NativeBuffer();
    std::size_t size() const;
    // A view borrowed until the next move or disposal. Never expose this view to JS.
    std::span<std::uint8_t> bytes();
    Value::Bytes copy();
    void dispose() noexcept;

private:
    friend struct app::JobInput;
    struct Storage;
    // A batch shares one reservation across disjoint slices, including any a worker retains.
    std::shared_ptr<Storage> storage_;
    std::size_t offset_ = 0;
    std::size_t length_ = 0;
};

// Share one queue between the functions drawing on the same capacity. Its owner must outlive those
// functions. Only native data may cross to a worker. Work should check the flag between bounded steps.
class JobQueue {
public:
    using Work = std::function<Value(const std::atomic<bool> &cancelled)>;
    using BufferWork = std::function<Value(NativeBuffer, const std::atomic<bool> &cancelled)>;

    // Counts queued, executing and awaiting delivery on the module thread.
    JobQueue(std::size_t workers, std::size_t maxOutstanding);
    JobQueue(const JobQueue &) = delete;
    JobQueue &operator=(const JobQueue &) = delete;
    ~JobQueue();

    // Answers the call once, rejecting with QUEUE_FULL or QUEUE_CLOSED. Cancellation removes queued work
    // and signals running work. Sending progress through a captured Call is thread safe.
    void submit(Call call, Work work);
    // Only an admitted job takes ownership. On refusal the caller can retry or dispose the buffer.
    bool submit(Call call, NativeBuffer &&input, BufferWork work);
    // Stops admission and requests cancellation without waiting. Destruction joins the workers.
    void close();

private:
    bool enqueue(Call call, NativeBuffer *input, BufferWork work);
    struct State;
    std::shared_ptr<State> state_;
};

// The shared queue configured by app({ jobs }), created on first use. A host without the setting
// can still use explicitly constructed queues.
JobQueue &appJobs();

// A page can open a buffer for transfer, submit bytes directly or submit a batch as one job.
// Batch items run in order until failure or cancellation. A retained slice keeps the reservation.
// The callback runs on appJobs(), with the same cancellation rules as JobQueue::submit.
void registerBufferJob(Registry &registry, const std::string &name, JobQueue::BufferWork work);

}  // namespace crossbind
