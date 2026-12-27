// A call that waits lets others run meanwhile, as a thread does (glue/callStacks.js), so it has what a thread has to
// itself. The locks of a build without threads are empty: here are ones that hold between calls. Those of a build with
// threads are real, and tell the calls apart by a number each.
#include <cerrno>
#include <climits>
#include <cstdint>
#include <cstdlib>
#include <cstring>
#include <ctime>
#include <emscripten.h>
#include <emscripten/proxying.h>
#include <emscripten/stack.h>
#include <emscripten/threading.h>
#include <new>
#include <pthread.h>
#include <unistd.h>
#include <utility>

extern "C" {
void emscripten_stack_init();
void* __cxa_get_globals();
int __cxa_atexit(void (*end)(void*), void* value, void* library);
int __pthread_key_create(pthread_key_t* key, void (*end)(void*));
int __pthread_key_delete(pthread_key_t key);
void* __real_pthread_getspecific(pthread_key_t key);
int __real_pthread_setspecific(pthread_key_t key, const void* value);
void __real_emscripten_thread_sleep(double ms);
int __real_emscripten_futex_wait(volatile void* at, uint32_t value, double ms);
bool __real_emscripten_proxy_sync_with_ctx(em_proxying_queue* queue, pthread_t thread, void (*work)(em_proxying_ctx*, void*), void* with);
int __real_pthread_spin_lock(pthread_spinlock_t* spin);
int __real___cxa_thread_atexit(void (*end)(void*), void* value, void* library);
}

EM_JS(void, crossbind_start_calls, (double running, double error, double caught, int caughtWords, double thread, double claimed, double base, double size), {
  const own = [running / 4, error / 4];
  for (let i = 0; i < caughtWords; i++) own.push(caught / 4 + i);
  if (thread) own.push(thread / 4);
  crossbindCalls.start({ own, thread: thread / 4, held: claimed / 4, base, size, newStack: _crossbind_new_stack, endCall: _crossbind_end_call, giveBack: _crossbind_give_back });
});
EM_JS(int, crossbind_is_let_wait, (), { return crossbindCalls.canWait(); });
EM_JS(void, crossbind_refuse, (), { crossbindCalls.refuse(); });

namespace {

// Each call by the start of its stack, in steps of 16 bytes: the one whose C++ runs now, or 0 for one that cannot wait,
// and the one on the module's own stack.
int running = 0;
int first = 0;
// How many locks the calls hold or wait for, none with threads, whose locks count for themselves.
int claimed = 0;

// Throws in a call that cannot wait, before anything has changed for it. The engine's own refusal would leave C++ without
// ending its objects, the locks they hold among them.
void needWait() {
  if (!crossbind_is_let_wait()) crossbind_refuse();
}

}  // namespace

#ifdef __EMSCRIPTEN_PTHREADS__

EM_JS(double, crossbind_blocks_for, (int value), { return crossbindCalls.blocksFor(value); });
EM_ASYNC_JS(int, crossbind_wait_aside, (double at, int value, double ms), {
  const wait = Atomics.waitAsync(HEAP32, at / 4, value, ms);
  const alive = setInterval(() => {}, 2 ** 30);  // Node ends while nothing but such a wait is left.
  try {
    return ['ok', 'not-equal', 'timed-out'].indexOf(await wait.value);
  } finally {
    clearInterval(alive);
  }
});

namespace {

// Where a thread keeps the number its locks know it by, which only libc's own code can name.
int* threadNumber() {
  const int number = gettid();
  for (int* at = reinterpret_cast<int*>(pthread_self());; at++) {
    if (*at != number) continue;
    *at = number + 1;
    const bool isIt = gettid() == number + 1;
    *at = number;
    if (isIt) return at;
  }
}

void giveBack(int, int = 0) {}
bool isHandedOver = false;

}  // namespace

extern "C" {

// Every lock, condition and join of a thread comes here to block.
int __wrap_emscripten_futex_wait(volatile void* at, uint32_t value, double ms) {
  constexpr int ANSWERS[] = {0, -EWOULDBLOCK, -ETIMEDOUT};
  if (!emscripten_is_main_runtime_thread() || isHandedOver) return __real_emscripten_futex_wait(at, value, ms);
  const double blocked = crossbind_blocks_for(value);
  if (blocked >= ms) return __real_emscripten_futex_wait(at, value, ms);
  if (blocked) {
    const int answer = __real_emscripten_futex_wait(at, value, blocked);
    if (answer != -ETIMEDOUT) return answer;
  }
  needWait();
  return ANSWERS[crossbind_wait_aside(static_cast<double>(reinterpret_cast<uintptr_t>(at)), value, ms - blocked)];
}

// Work handed to another thread, as every access to a file of OPFS is, needs no other call, so this wait blocks: a call
// that stood aside here would keep the file system's locks, which m.FS cannot wait for.
bool __wrap_emscripten_proxy_sync_with_ctx(em_proxying_queue* queue, pthread_t thread, void (*work)(em_proxying_ctx*, void*), void* with) {
  if (!emscripten_is_main_runtime_thread()) return __real_emscripten_proxy_sync_with_ctx(queue, thread, work, with);
  const bool outer = std::exchange(isHandedOver, true);
  const bool isDone = __real_emscripten_proxy_sync_with_ctx(queue, thread, work, with);
  isHandedOver = outer;
  return isDone;
}

// It turns until the lock is free, which a call that waits with it never gets to do.
int __wrap_pthread_spin_lock(pthread_spinlock_t* spin) {
  while (pthread_spin_trylock(spin)) {
    if (!emscripten_is_main_runtime_thread() || crossbind_blocks_for(0)) return __real_pthread_spin_lock(spin);
    emscripten_futex_wait(spin, EBUSY, 1);
  }
  return 0;
}

// A thread_local variable of the page's thread is one for all calls, so it does not end with the call that made it.
int __wrap___cxa_thread_atexit(void (*end)(void*), void* value, void* library) {
  return emscripten_is_main_runtime_thread() ? __cxa_atexit(end, value, library) : __real___cxa_thread_atexit(end, value, library);
}

}

#else

EM_ASYNC_JS(void, crossbind_sleep, (double ms), { await new Promise((wake) => setTimeout(wake, ms)); });
EM_ASYNC_JS(void, crossbind_park, (int call), { await new Promise((wake) => crossbindCalls.parked.set(call, wake)); });
EM_JS(void, crossbind_unpark, (int call), {
  crossbindCalls.parked.get(call)();
  crossbindCalls.parked.delete(call);
});

namespace {

int* threadNumber() { return nullptr; }

// A call that holds a lock, or waits in line for one or for a condition.
struct Claim {
  const void* on;
  int call;
  int times;
  bool isShared;
  bool isWaiting;
};
Claim* claims = nullptr;
int room = 0;

void add(const Claim& claim) {
  if (claimed == room) {
    room = room * 2 + 16;
    claims = static_cast<Claim*>(std::realloc(claims, room * sizeof(Claim)));
    if (!claims) std::abort();
  }
  claims[claimed++] = claim;
}

void drop(int at) {
  claimed--;
  std::memmove(claims + at, claims + at + 1, (claimed - at) * sizeof(Claim));
}

int held(const void* on, int call) {
  for (int i = claimed; i-- > 0;) if (claims[i].on == on && claims[i].call == call && !claims[i].isWaiting) return i;
  return -1;
}

bool isFree(const void* on, bool isShared) {
  for (int i = claimed; i-- > 0;) if (claims[i].on == on && !claims[i].isWaiting && !(isShared && claims[i].isShared)) return false;
  return true;
}

int lock(const void* on, bool isShared = false) {
  const int mine = held(on, running);
  if (mine >= 0) {
    claims[mine].times++;
    return 0;
  }
  if (isFree(on, isShared)) {
    add({on, running, 1, isShared, false});
    return 0;
  }
  needWait();
  add({on, running, 1, isShared, true});
  crossbind_park(running);  // The one that gives the lock back hands it over.
  return 0;
}

int tryLock(const void* on, bool isShared = false) {
  return held(on, running) >= 0 || isFree(on, isShared) ? lock(on, isShared) : EBUSY;
}

void handOver(const void* on) {
  for (int i = 0; i < claimed; i++) {
    if (claims[i].on != on || !claims[i].isWaiting) continue;
    if (!isFree(on, claims[i].isShared)) return;
    claims[i].isWaiting = false;
    crossbind_unpark(claims[i].call);
  }
}

// One call can give back what another took, as a handle that is locked and unlocked by two calls does.
int unlock(const void* on) {
  int at = held(on, running);
  for (int i = claimed; at < 0 && i-- > 0;) if (claims[i].on == on && !claims[i].isWaiting) at = i;
  if (at < 0 || --claims[at].times) return 0;
  drop(at);
  handOver(on);
  return 0;
}

int ring(const void* bell, bool isForAll) {
  for (int i = 0; i < claimed;) {
    if (claims[i].on != bell) {
      i++;
      continue;
    }
    const int call = claims[i].call;
    drop(i);
    crossbind_unpark(call);
    if (!isForAll) break;
  }
  return 0;
}

// What a call holds of the locks taken since there were `from`.
void giveBack(int call, int from = 0) {
  for (int i = claimed; i-- > from;) {
    if (claims[i].call != call) continue;
    const void* on = claims[i].on;
    drop(i);
    handOver(on);
  }
}

}  // namespace

extern "C" {

int pthread_mutex_lock(pthread_mutex_t* mutex) { return lock(mutex); }
int pthread_mutex_trylock(pthread_mutex_t* mutex) { return tryLock(mutex); }
int pthread_mutex_unlock(pthread_mutex_t* mutex) { return unlock(mutex); }
int pthread_spin_lock(pthread_spinlock_t* spin) { return lock(const_cast<int*>(spin)); }
int pthread_spin_trylock(pthread_spinlock_t* spin) { return tryLock(const_cast<int*>(spin)); }
int pthread_spin_unlock(pthread_spinlock_t* spin) { return unlock(const_cast<int*>(spin)); }
int __wrap_pthread_rwlock_rdlock(pthread_rwlock_t* rwlock) { return lock(rwlock, true); }
int __wrap_pthread_rwlock_wrlock(pthread_rwlock_t* rwlock) { return lock(rwlock); }
int __wrap_pthread_rwlock_tryrdlock(pthread_rwlock_t* rwlock) { return tryLock(rwlock, true); }
int __wrap_pthread_rwlock_trywrlock(pthread_rwlock_t* rwlock) { return tryLock(rwlock); }
int __wrap_pthread_rwlock_unlock(pthread_rwlock_t* rwlock) { return unlock(rwlock); }

int __wrap_pthread_cond_wait(pthread_cond_t* cond, pthread_mutex_t* mutex) {
  needWait();
  add({cond, running, 1, false, true});
  unlock(mutex);
  crossbind_park(running);
  return lock(mutex);
}
// Wakes by itself every so often, as a condition is free to, and says when the time is over.
int pthread_cond_timedwait(pthread_cond_t*, pthread_mutex_t* mutex, const timespec* until) {
  if (crossbind_is_let_wait()) {
    unlock(mutex);
    crossbind_sleep(1);
    lock(mutex);
  }
  timespec now;
  clock_gettime(CLOCK_REALTIME, &now);
  return now.tv_sec > until->tv_sec || (now.tv_sec == until->tv_sec && now.tv_nsec >= until->tv_nsec) ? ETIMEDOUT : 0;
}
int __wrap_pthread_cond_signal(pthread_cond_t* cond) { return ring(cond, false); }
int __wrap_pthread_cond_broadcast(pthread_cond_t* cond) { return ring(cond, true); }

int pthread_once(pthread_once_t* once, void (*start)()) {
  constexpr pthread_once_t DONE = 2;
  if (*once == DONE) return 0;
  lock(once);
  if (*once != DONE) {
    start();
    *once = DONE;
  }
  return unlock(once);
}

// A function's own static, whose start can wait: the others that come to it wait for that start.
int __cxa_guard_acquire(char* guard) {
  if (held(guard, running) >= 0) std::abort();  // Its start needs itself.
  lock(guard);
  if (!*guard) return 1;
  unlock(guard);
  return 0;
}
void __cxa_guard_release(char* guard) {
  *guard = 1;
  unlock(guard);
}
void __cxa_guard_abort(char* guard) { unlock(guard); }

// A thread_local variable is one for all calls here, so it does not end with the call that made it.
int __cxa_thread_atexit(void (*end)(void*), void* value, void* library) { return __cxa_atexit(end, value, library); }

// A sleep that keeps the thread would also stop the call it may be waiting for.
void __wrap_emscripten_thread_sleep(double ms) {
  if (crossbind_is_let_wait()) crossbind_sleep(ms);
  else __real_emscripten_thread_sleep(ms);
}

}

#endif

namespace {

// What lies above the stack of a call beside the first: its own values for the keys of libraries, such as the last error.
struct alignas(16) Beside {
  Beside* next;
  void* values[PTHREAD_KEYS_MAX];
};
Beside* besides = nullptr;
// The last to end stays for the next, as a thread of a pool does: a call can then ask for the error the one before left.
Beside* spare = nullptr;
size_t stackSize = 0;
void (*keyEnds[PTHREAD_KEYS_MAX])(void*);

Beside* besideOf(int call) { return reinterpret_cast<Beside*>(static_cast<uintptr_t>(call) * 16); }
int callOf(Beside* beside) { return reinterpret_cast<uintptr_t>(beside) / 16; }
// A thread beside has values of its own.
bool isBeside() { return emscripten_is_main_runtime_thread() && running && running != first; }

void endValues(Beside* call) {
  bool hasMore = true;
  for (int round = 0; hasMore && round < PTHREAD_DESTRUCTOR_ITERATIONS; round++) {
    hasMore = false;
    for (int key = 0; key < PTHREAD_KEYS_MAX; key++) {
      void* value = call->values[key];
      call->values[key] = nullptr;
      if (!value || !keyEnds[key]) continue;
      keyEnds[key](value);
      hasMore = true;
    }
  }
}

__attribute__((constructor)) void startCalls() {
  emscripten_stack_init();
  const uintptr_t base = emscripten_stack_get_base();
  stackSize = base - emscripten_stack_get_end();
  first = base / 16;
  const auto at = [](const void* address) { return static_cast<double>(reinterpret_cast<uintptr_t>(address)); };
  constexpr int CAUGHT_WORDS = sizeof(void*) / 4 + 1;
  crossbind_start_calls(at(&running), at(&errno), at(__cxa_get_globals()), CAUGHT_WORDS, at(threadNumber()), at(&claimed), base, stackSize);
}

}  // namespace

extern "C" {

// For a library that waits in a way of its own, such as curl for the network: the call that runs now, 0 for one that
// cannot wait.
int crossbind_waiting_call() { return crossbind_is_let_wait() ? running : 0; }

EMSCRIPTEN_KEEPALIVE int crossbind_new_stack() {
  if (spare) return callOf(std::exchange(spare, nullptr));
  auto* low = static_cast<char*>(std::aligned_alloc(16, stackSize + sizeof(Beside)));
  if (!low) return 0;
  besides = new (low + stackSize) Beside{besides, {}};
  return callOf(besides);
}

EMSCRIPTEN_KEEPALIVE void crossbind_give_back(int from) { giveBack(running, from); }

EMSCRIPTEN_KEEPALIVE void crossbind_end_call(int call) {
  giveBack(call);
  if (call == first) return;
  Beside* old = std::exchange(spare, besideOf(call));
  if (!old) return;
  running = callOf(old);
  endValues(old);
  Beside** at = &besides;
  while (*at != old) at = &(*at)->next;
  *at = old->next;
  std::free(reinterpret_cast<char*>(old) - stackSize);
}

int pthread_key_create(pthread_key_t* key, void (*end)(void*)) {
  const int error = __pthread_key_create(key, end);
  if (!error) keyEnds[*key] = end;
  return error;
}
int pthread_key_delete(pthread_key_t key) {
  keyEnds[key] = nullptr;
  if (emscripten_is_main_runtime_thread()) {
    for (Beside* call = besides; call; call = call->next) call->values[key] = nullptr;
  }
  return __pthread_key_delete(key);
}
void* __wrap_pthread_getspecific(pthread_key_t key) {
  return isBeside() ? besideOf(running)->values[key] : __real_pthread_getspecific(key);
}
int __wrap_pthread_setspecific(pthread_key_t key, const void* value) {
  if (!isBeside()) return __real_pthread_setspecific(key, value);
  besideOf(running)->values[key] = const_cast<void*>(value);
  return 0;
}

}
