#include "class.hpp"
#include "quickjs.h"
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <exception>
#include <fstream>
#include <iterator>
#include <memory>
#include <string>
#include <unordered_map>
#include <utility>
#include <vector>

struct ContextData { JSClassID uint8Class; };

struct LocalValue {
    JSContext *ctx;
    JSValue value;
    ~LocalValue() { JS_FreeValue(ctx, value); }
};

struct Input { const void *data; size_t len; };

static std::vector<Input> stringViews(const std::vector<std::string> &values) {
    std::vector<Input> views;
    views.reserve(values.size());
    for (const auto &value : values) views.push_back({value.data(), value.size()});
    return views;
}

static JSValue collectGarbage(JSContext *ctx, JSValueConst, int, JSValueConst *) {
    JS_RunGC(JS_GetRuntime(ctx));
    return JS_UNDEFINED;
}

static JSValue print(JSContext *ctx, JSValueConst, int argc, JSValueConst *argv) {
    for (int i = 0; i < argc; ++i) {
        size_t length;
        const char *text = JS_ToCStringLen(ctx, &length, argv[i]);
        if (!text) return JS_EXCEPTION;
        if (i) std::putchar(' ');
        std::fwrite(text, 1, length, stdout);
        JS_FreeCString(ctx, text);
    }
    std::putchar('\n');
    return JS_UNDEFINED;
}

static bool prepare(JSContext *ctx, ContextData &data) {
    // Use the engine's class ID. Neither a forged prototype nor a one-byte element size identifies Uint8Array.
    JSValue zero = JS_NewInt32(ctx, 0);
    JSValue sample = JS_NewTypedArray(ctx, 1, &zero, JS_TYPED_ARRAY_UINT8);
    if (JS_IsException(sample)) return false;
    data.uint8Class = JS_GetClassID(sample);
    JS_FreeValue(ctx, sample);
    JS_SetContextOpaque(ctx, &data);
    JSValue gc = JS_NewCFunction(ctx, collectGarbage, "collectGarbage", 0);
    if (JS_IsException(gc)) return false;
    JSValue global = JS_GetGlobalObject(ctx);
    bool ok = JS_SetPropertyStr(ctx, global, "collectGarbage", gc) >= 0;
    if (ok) {
        JSValue printer = JS_NewCFunction(ctx, print, "print", 1);
        ok = !JS_IsException(printer) && JS_SetPropertyStr(ctx, global, "print", printer) >= 0;
    }
    JS_FreeValue(ctx, global);
    return ok;
}

static bool readArg(JSContext *ctx, JSValueConst value, int32_t &out) {
    double number;
    if (!JS_IsNumber(value)) {
        JS_ThrowTypeError(ctx, "Expected a number");
        return false;
    }
    if (JS_ToFloat64(ctx, &number, value) < 0) return false;
    if (number < INT32_MIN || number > INT32_MAX || std::trunc(number) != number) {
        JS_ThrowRangeError(ctx, "Expected a signed 32-bit integer");
        return false;
    }
    out = static_cast<int32_t>(number);
    return true;
}

static bool readArg(JSContext *ctx, JSValueConst value, std::string &out) {
    if (!JS_IsString(value)) {
        JS_ThrowTypeError(ctx, "Expected a string");
        return false;
    }
    size_t length = 0;
    auto release = [ctx](const char *data) { JS_FreeCString(ctx, data); };
    std::unique_ptr<const char, decltype(release)> text(JS_ToCStringLen(ctx, &length, value), release);
    if (!text) return false;
    out.assign(text.get(), length);
    return true;
}

static bool readArg(JSContext *ctx, JSValueConst value, std::vector<uint8_t> &out) {
    if (JS_GetClassID(value) != static_cast<ContextData *>(JS_GetContextOpaque(ctx))->uint8Class) {
        JS_ThrowTypeError(ctx, "Expected a Uint8Array");
        return false;
    }
    size_t offset, length, capacity;
    LocalValue buffer{ctx, JS_GetTypedArrayBuffer(ctx, value, &offset, &length, nullptr)};
    if (JS_IsException(buffer.value)) return false;
    const auto *base = JS_GetArrayBuffer(ctx, &capacity, buffer.value);
    if (!base) return false;
    if (offset > capacity || length > capacity - offset) {
        JS_ThrowRangeError(ctx, "Uint8Array outside its buffer");
        return false;
    }
    // No JS calls between acquiring the pointer and finishing the copy.
    out.assign(base + offset, base + offset + length);
    return true;
}

template<class T>
static bool readArg(JSContext *ctx, JSValueConst value, std::vector<T> &out) {
    int array = JS_IsArray(ctx, value);
    if (array < 0) return false;
    if (!array) {
        JS_ThrowTypeError(ctx, "Expected an Array");
        return false;
    }
    LocalValue length{ctx, JS_GetPropertyStr(ctx, value, "length")};
    int32_t count;
    if (JS_IsException(length.value) || !readArg(ctx, length.value, count)) return false;
    if (count < 0) {
        JS_ThrowRangeError(ctx, "Negative array length");
        return false;
    }
    // Validate each own element before allocating space for it. A sparse array may claim a huge length.
    for (int32_t i = 0; i < count; ++i) {
        JSAtom index = JS_NewAtomUInt32(ctx, i);
        if (index == JS_ATOM_NULL) return false;
        const int present = JS_GetOwnProperty(ctx, nullptr, value, index);
        JS_FreeAtom(ctx, index);
        if (present < 0) return false;
        if (!present) {
            JS_ThrowTypeError(ctx, "Expected a dense Array");
            return false;
        }
        LocalValue element{ctx, JS_GetPropertyUint32(ctx, value, i)};
        T item;
        if (JS_IsException(element.value) || !readArg(ctx, element.value, item)) return false;
        out.push_back(std::move(item));
    }
    return true;
}

static JSValue copyBytes(JSContext *ctx, const uint8_t *data, size_t length) {
    JSValue args[] = {JS_NewArrayBufferCopy(ctx, data, length), JS_UNDEFINED, JS_UNDEFINED};
    if (JS_IsException(args[0])) return JS_EXCEPTION;
    JSValue bytes = JS_NewTypedArray(ctx, 3, args, JS_TYPED_ARRAY_UINT8);
    JS_FreeValue(ctx, args[0]);
    return bytes;
}

static JSValue result(JSContext *ctx, const std::vector<uint8_t> &value) { return copyBytes(ctx, value.data(), value.size()); }
static JSValue result(JSContext *ctx, int32_t value) { return JS_NewInt32(ctx, value); }
static JSValue result(JSContext *ctx, const std::string &value) { return JS_NewStringLen(ctx, value.data(), value.size()); }
static JSValue result(JSContext *ctx, Input text) { return JS_NewStringLen(ctx, static_cast<const char *>(text.data), text.len); }

template<class T>
static JSValue copyArray(JSContext *ctx, const T *data, size_t length) {
    if (length > INT32_MAX) return JS_ThrowRangeError(ctx, "Array too large");
    JSValue array = JS_NewArray(ctx);
    if (JS_IsException(array)) return JS_EXCEPTION;
    for (uint32_t i = 0; i < length; ++i) {
        JSValue item = result(ctx, data[i]);
        if (JS_IsException(item) || JS_DefinePropertyValueUint32(ctx, array, i, item, JS_PROP_C_W_E) < 0) {
            JS_FreeValue(ctx, array);
            return JS_EXCEPTION;
        }
    }
    return array;
}

template<class T>
static JSValue result(JSContext *ctx, const std::vector<T> &value) {
    return copyArray(ctx, value.data(), value.size());
}

template<typename Call>
static JSValue checked(JSContext *ctx, int argc, int expected, Call call) {
    if (argc != expected) return JS_ThrowTypeError(ctx, "Expected %d arguments", expected);
    try {
        return call();
    } catch (const std::exception &e) {
        return JS_ThrowInternalError(ctx, "%s", e.what());
    } catch (...) {
        return JS_ThrowInternalError(ctx, "Unknown C++ exception");
    }
}

struct Reply { JSContext *ctx; JSValue value; void *instance = nullptr; };
extern "C" void quickjs_instance(Reply *out, void *instance) {
    out->instance = instance;
}
extern "C" void quickjs_integer(Reply *out, int32_t value) {
    out->value = result(out->ctx, value);
}
extern "C" void quickjs_integers(Reply *out, const int32_t *data, size_t len) {
    out->value = copyArray(out->ctx, data, len);
}
extern "C" void quickjs_strings(Reply *out, const Input *data, size_t len) {
    out->value = copyArray(out->ctx, data, len);
}
extern "C" void quickjs_bytes(Reply *out, const uint8_t *data, size_t len) {
    out->value = copyBytes(out->ctx, data, len);
}
extern "C" void quickjs_text(Reply *out, const char *data, size_t len, bool error) {
    JSValue text = JS_NewStringLen(out->ctx, data, len);
    if (!error || JS_IsException(text)) {
        out->value = text;
        return;
    }
    JSValue reason = JS_NewError(out->ctx);
    if (JS_IsException(reason)) {
        JS_FreeValue(out->ctx, text);
        return;
    }
    if (JS_SetPropertyStr(out->ctx, reason, "message", text) < 0) {
        JS_FreeValue(out->ctx, reason);
        return;
    }
    out->value = JS_Throw(out->ctx, reason);
}

#include "bindings.inc"

static int init(JSContext *ctx, JSModuleDef *module) {
    for (const auto &item : exports) {
        JSValue fn = item.bind ? item.bind(ctx, item) : JS_NewCFunction(ctx, item.fn, item.name, item.arity);
        if (JS_IsException(fn) || JS_SetModuleExport(ctx, module, item.name, fn) < 0) return -1;
    }
    return 0;
}

// A catch handler can arrive in a later job. Keep each rejected promise alive
// until it is handled or the queue empties, even when two share a reason.
struct Rejections {
    JSContext *ctx;
    std::unordered_map<void *, JSValue> pending;
    bool failed = false;

    static void track(JSContext *ctx, JSValueConst promise, JSValueConst, JS_BOOL handled, void *opaque) {
        auto &state = *static_cast<Rejections *>(opaque);
        auto key = JS_VALUE_GET_PTR(promise);
        if (handled) {
            if (state.pending.erase(key)) JS_FreeValue(ctx, promise);
        } else {
            try {
                if (state.pending.emplace(key, promise).second) JS_DupValue(ctx, promise);
            } catch (...) {
                state.failed = true;
            }
        }
    }

    ~Rejections() {
        for (const auto &item : pending) JS_FreeValue(ctx, item.second);
    }
};

static bool evaluate(JSContext *ctx, const std::string &script, const char *file) {
    auto module = JS_NewCModule(ctx, "native", init);
    if (!module) return false;
    for (const auto &item : exports) {
        if (JS_AddModuleExport(ctx, module, item.name) < 0) return false;
    }
    JSRuntime *rt = JS_GetRuntime(ctx);
    Rejections rejections{ctx, {}};
    JS_SetHostPromiseRejectionTracker(rt, Rejections::track, &rejections);
    LocalValue moduleResult{ctx, JS_Eval(ctx, script.data(), script.size(), file, JS_EVAL_TYPE_MODULE)};
    int status = JS_IsException(moduleResult.value) ? -1 : 1;
    while (status > 0) status = JS_ExecutePendingJob(rt, nullptr);
    JS_SetHostPromiseRejectionTracker(rt, nullptr, nullptr);
    if (rejections.failed) {
        std::fprintf(stderr, "%s: cannot track promise rejections\n", file);
        return false;
    }
    if (status < 0 || !rejections.pending.empty()) {
        LocalValue error{ctx, status < 0 ? JS_GetException(ctx) : JS_PromiseResult(ctx, rejections.pending.begin()->second)};
        const char *message = JS_ToCString(ctx, error.value);
        std::fprintf(stderr, "%s: %s%s\n", file, status < 0 ? "" : "unhandled rejection: ", message ? message : "module failed");
        JS_FreeCString(ctx, message);
        return false;
    }
    if (JS_PromiseState(ctx, moduleResult.value) != JS_PROMISE_FULFILLED) {
        std::fprintf(stderr, "%s: asynchronous modules must settle without external events\n", file);
        return false;
    }
    return true;
}

static bool run(JSRuntime *rt, const char *file) {
    std::ifstream input(file, std::ios::binary);
    if (!input) {
        std::fprintf(stderr, "%s: cannot open module\n", file);
        return false;
    }
    const std::string script(std::istreambuf_iterator<char>(input), {});
    ContextData data{};
    JSContext *ctx = JS_NewContext(rt);
    const bool ok = ctx && prepare(ctx, data) && evaluate(ctx, script, file);
    if (ctx) JS_FreeContext(ctx);
    JS_RunGC(rt);
    return ok;
}

int main(int argc, char **argv) {
    if (argc < 2) {
        std::fprintf(stderr, "Usage: %s module.mjs [module.mjs ...]\n", argv[0]);
        return 2;
    }
    JSRuntime *rt = JS_NewRuntime();
    if (!rt) return 1;
    bool ok = true;
    for (int i = 1; i < argc && ok; ++i) ok = run(rt, argv[i]);
    JS_FreeRuntime(rt);
    return ok ? 0 : 1;
}
