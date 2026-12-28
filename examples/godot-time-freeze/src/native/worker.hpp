#pragma once

#include <condition_variable>
#include <functional>
#include <mutex>
#include <thread>

namespace lab {

// Runs one job at a time beside the engine's frame.
class Worker {
public:
    Worker() : thread_([this] { loop(); }) {}
    ~Worker() {
        finish();
        {
            std::lock_guard guard(lock_);
            isOver_ = true;
        }
        changed_.notify_all();
        thread_.join();
    }
    void start(std::function<void()> job) {
        finish();
        {
            std::lock_guard guard(lock_);
            job_ = std::move(job);
        }
        changed_.notify_all();
    }
    void finish() {
        std::unique_lock guard(lock_);
        changed_.wait(guard, [this] { return !job_; });
    }
    bool isBusy() {
        std::lock_guard guard(lock_);
        return static_cast<bool>(job_);
    }

private:
    void loop() {
        std::unique_lock guard(lock_);
        while (true) {
            changed_.wait(guard, [this] { return job_ || isOver_; });
            if (isOver_) return;
            guard.unlock();
            job_();
            guard.lock();
            job_ = nullptr;
            changed_.notify_all();
        }
    }

    std::mutex lock_;
    std::condition_variable changed_;
    std::function<void()> job_;
    bool isOver_ = false;
    std::thread thread_; // last, as it uses the rest
};

} // namespace lab
