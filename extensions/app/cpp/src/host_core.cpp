#include "host_core.h"
#if defined(__APPLE__)
#include <TargetConditionals.h>
#endif
#ifdef __ANDROID__
#include "android/frame_spare.h"
#include "crossbind/jobs.h"
#endif

#include <emscripten/bind.h>

#include <algorithm>
#include <array>
#include <atomic>
#include <cctype>
#include <cstdio>
#include <filesystem>
#include <fstream>
#include <future>
#include <limits>
#include <random>
#include <sstream>

namespace crossbind::app {

namespace {

class VectorBuffer : public jsi::MutableBuffer {
public:
    explicit VectorBuffer(std::vector<uint8_t> bytes) : bytes_(std::move(bytes)) {}
    size_t size() const override { return bytes_.size(); }
    uint8_t *data() override { return bytes_.data(); }

private:
    std::vector<uint8_t> bytes_;
};

constexpr char B64[] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

}  // namespace

std::string toBase64(const uint8_t *bytes, size_t length) {
    std::string out;
    out.reserve((length + 2) / 3 * 4);
    size_t i = 0;
    for (; i + 2 < length; i += 3) {
        const uint32_t n = (bytes[i] << 16) | (bytes[i + 1] << 8) | bytes[i + 2];
        out += B64[n >> 18];
        out += B64[(n >> 12) & 63];
        out += B64[(n >> 6) & 63];
        out += B64[n & 63];
    }
    if (i < length) {
        const uint32_t n = (bytes[i] << 16) | ((i + 1 < length ? bytes[i + 1] : 0) << 8);
        out += B64[n >> 18];
        out += B64[(n >> 12) & 63];
        out += i + 1 < length ? B64[(n >> 6) & 63] : '=';
        out += '=';
    }
    return out;
}

std::vector<uint8_t> fromBase64(const std::string &text) {
    static const auto index = [] {
        std::array<uint8_t, 256> table{};
        for (uint8_t i = 0; i < 64; i += 1) table[static_cast<uint8_t>(B64[i])] = i;
        return table;
    }();
    const size_t padding = text.size() >= 2 && text[text.size() - 1] == '=' ? (text[text.size() - 2] == '=' ? 2 : 1) : 0;
    std::vector<uint8_t> bytes(text.size() / 4 * 3 - padding);
    size_t o = 0;
    for (size_t i = 0; i + 3 < text.size(); i += 4) {
        const uint32_t n = (index[static_cast<uint8_t>(text[i])] << 18) | (index[static_cast<uint8_t>(text[i + 1])] << 12)
            | (index[static_cast<uint8_t>(text[i + 2])] << 6) | index[static_cast<uint8_t>(text[i + 3])];
        if (o < bytes.size()) bytes[o++] = n >> 16;
        if (o < bytes.size()) bytes[o++] = (n >> 8) & 255;
        if (o < bytes.size()) bytes[o++] = n & 255;
    }
    return bytes;
}

namespace {

std::vector<uint8_t> bytesOf(const std::string &text) { return std::vector<uint8_t>(text.begin(), text.end()); }

// The app's one module, which the app's native code emits events through from any thread, and the events sent before it
// started, as from an extension's onStart, which it gets first as it starts, in their order.
std::atomic<Core *> running{nullptr};
struct EarlyEvent {
    std::string event;
    std::string json;
    bool isHeld;
    Reach reach;
    uint64_t page;
};
std::mutex earlyMutex;
std::vector<EarlyEvent> earlyEvents;

constexpr size_t TOKEN_LENGTH = 32;
}  // namespace

// 128 random bits, as hex.
std::string randomToken() {
    std::random_device random;
    char token[33];
    std::snprintf(token, sizeof token, "%08x%08x%08x%08x", random(), random(), random(), random());
    return token;
}

namespace {

void setFunction(jsi::Runtime &rt, const char *name, unsigned params, jsi::HostFunctionType fn) {
    rt.global().setProperty(rt, name, jsi::Function::createFromHostFunction(rt, jsi::PropNameID::forAscii(rt, name), params, std::move(fn)));
}

// The page's requests for bytes, each answered by a function of the host bundle: a message with its attachments in the
// request body, and a large result read after its reply.
const std::map<std::string, std::string> ROUTES{
    {"/b/frame", "__crossbind_frame"},
    {"/b/result", "__crossbind_result"},
};
// What a served origin's pages send their calls' bytes under, the app's own /b/ paths after it.
constexpr std::string_view CALLS_PREFIX = "/__crossbind";

const std::map<std::string, std::string> MIME_TYPES{
    {"html", "text/html; charset=utf-8"},
    {"js", "text/javascript; charset=utf-8"},
    {"mjs", "text/javascript; charset=utf-8"},
    {"css", "text/css; charset=utf-8"},
    {"json", "application/json"},
    {"map", "application/json"},
    {"txt", "text/plain; charset=utf-8"},
    {"svg", "image/svg+xml"},
    {"png", "image/png"},
    {"jpg", "image/jpeg"},
    {"jpeg", "image/jpeg"},
    {"gif", "image/gif"},
    {"webp", "image/webp"},
    {"ico", "image/x-icon"},
    {"wasm", "application/wasm"},
    {"woff", "font/woff"},
    {"woff2", "font/woff2"},
    {"ttf", "font/ttf"},
    {"otf", "font/otf"},
    {"avif", "image/avif"},
    {"bmp", "image/bmp"},
    {"mp4", "video/mp4"},
    {"m4v", "video/mp4"},
    {"mov", "video/quicktime"},
    {"webm", "video/webm"},
    {"ogv", "video/ogg"},
    {"mp3", "audio/mpeg"},
    {"m4a", "audio/mp4"},
    {"aac", "audio/aac"},
    {"wav", "audio/wav"},
    {"ogg", "audio/ogg"},
    {"oga", "audio/ogg"},
    {"opus", "audio/ogg"},
    {"flac", "audio/flac"},
    {"vtt", "text/vtt; charset=utf-8"},
    {"csv", "text/csv; charset=utf-8"},
    {"xml", "application/xml"},
    {"pdf", "application/pdf"},
    {"zip", "application/zip"},
};

// A page can redeem this once. No ArrayBuffer ever borrows the vector we
// move to the scheme response. Dropping the page also drops its handles.
struct ByteResult final : jsi::NativeState {
    explicit ByteResult(Value value) : value(std::move(value)) {}
    Value value;
};

jsi::Value byteView(jsi::Runtime &rt, Value::Bytes bytes) {
    jsi::ArrayBuffer buffer(rt, std::make_shared<VectorBuffer>(std::move(bytes)));
    return rt.global().getPropertyAsFunction(rt, "Uint8Array").callAsConstructor(rt, std::move(buffer));
}

// A Value as the module's JavaScript holds it, its bytes a Uint8Array.
jsi::Value jsiOf(jsi::Runtime &rt, const Value &value) {
    if (value.isNull()) return jsi::Value::null();
    if (value.isBool()) return jsi::Value(value.asBool());
    if (value.isNumber()) return jsi::Value(value.asNumber());
    if (value.isString()) return jsi::Value(rt, jsi::String::createFromUtf8(rt, validUtf8(value.asString())));
    if (value.isBytes()) return byteView(rt, value.asBytes());
    if (value.isArray()) {
        const Value::Array &items = value.asArray();
        jsi::Array array(rt, items.size());
        for (size_t i = 0; i < items.size(); i += 1) array.setValueAtIndex(rt, i, jsiOf(rt, items[i]));
        return jsi::Value(rt, array);
    }
    jsi::Object object(rt);
    for (const auto &[name, member] : value.asObject()) object.setProperty(rt, jsi::PropNameID::forUtf8(rt, validUtf8(name)), jsiOf(rt, member));
    return jsi::Value(rt, object);
}

// Direct frame replies keep both sides of the request live at once.
// macOS still benefits at 1.5 MiB for both one and many parts. Larger
// grouped replies raise peak memory, so fetch those separately.
#if defined(__APPLE__) && TARGET_OS_OSX
constexpr size_t maxDirectBytes = 1536 * 1024;
#else
constexpr size_t maxDirectBytes = 1024 * 1024;
#endif

struct ByteGroup {
    Value::Bytes bytes;
    bool framed;
};

// Large arrays of byte results can ride one page-owned result handle.
// Leave mixed arrays, small replies and sizes outside the transport range
// to the ordinary codec. Do not consume immutable values shared by jobs.
std::optional<ByteGroup> groupedBytes(const Value::Array &items, bool direct) {
    // Fetching the body separately and restoring independent buffers can
    // outweigh inline encoding for small batches. Leave room for the port header.
    constexpr size_t threshold = 64 * 1024;
    constexpr size_t maxPayload = std::numeric_limits<int>::max() - 4;
    size_t total = 0;
    for (const auto &item : items) {
        if (!item.isBytes()) return std::nullopt;
        const auto size = item.asBytes().size();
        if (size > maxPayload - total) return std::nullopt;
        total += size;
    }
    if (total < threshold) return std::nullopt;
    direct = direct && total <= maxDirectBytes;
    Value::Bytes bytes;
    if (direct) {
        // The page needs each length before it can restore independent views.
        // Use little-endian uint32s, as on the Android message port.
        if ((maxPayload - total) / 4 <= items.size()) return std::nullopt;
        bytes.reserve(total + 4 * (1 + items.size()));
        const auto append = [&](size_t n) {
            for (unsigned shift = 0; shift < 32; shift += 8) bytes.push_back(static_cast<uint8_t>(n >> shift));
        };
        append(items.size());
        for (const auto &item : items) append(item.asBytes().size());
    } else {
        bytes.reserve(total);
    }
    for (const auto &item : items) {
        const auto &part = item.asBytes();
        bytes.insert(bytes.end(), part.begin(), part.end());
    }
    return ByteGroup{std::move(bytes), direct};
}

jsi::Value jsiOf(jsi::Runtime &rt, Value &&value) {
    if (value.isBytes()) return byteView(rt, RegistryAccess::takeBytes(std::move(value)));
    return jsiOf(rt, value);
}

// A path as a URL has it, its %XX escapes undone, as a URL's parser does, which leaves a "%" before anything else as it
// is: none for a NUL, which no file's name holds.
std::optional<std::string> decodedPath(const std::string &path) {
    std::string decoded;
    decoded.reserve(path.size());
    for (size_t i = 0; i < path.size(); i += 1) {
        if (path[i] != '%' || i + 2 >= path.size() || !std::isxdigit(static_cast<unsigned char>(path[i + 1]))
            || !std::isxdigit(static_cast<unsigned char>(path[i + 2]))) {
            decoded += path[i];
            continue;
        }
        const char byte = static_cast<char>(std::stoi(path.substr(i + 1, 2), nullptr, 16));
        if (byte == '\0') return std::nullopt;
        decoded += byte;
        i += 2;
    }
    return decoded;
}

std::string abortReply(const std::string &name) { return errorReply("crossbind: " + name + " was cancelled", "AbortError"); }

// A failed call's reply with how many of its messages went before it.
std::string countedReply(std::string reply, double sent) {
    reply.insert(reply.size() - 1, "," + std::to_string(static_cast<long long>(sent)));
    return reply;
}

// The answer of the host bundle's function for a request of this page's.
SchemeResponse binaryCall(jsi::Runtime &rt, const std::string &function, SchemeRequest &request, long long page) {
    jsi::ArrayBuffer body(rt, std::make_shared<VectorBuffer>(std::move(request.body)));
    auto reply = rt.global().getPropertyAsFunction(rt, function.c_str())
                     .call(rt, jsi::String::createFromUtf8(rt, request.query), std::move(body), static_cast<double>(page));
    if (reply.isString()) return SchemeResponse{200, "application/json", bytesOf(reply.asString(rt).utf8(rt))};
    auto view = reply.asObject(rt);
    if (view.hasNativeState<ByteResult>(rt)) {
        auto result = view.getNativeState<ByteResult>(rt);
        return SchemeResponse{200, "application/octet-stream", RegistryAccess::takeBytes(std::move(result->value))};
    }
    auto buffer = view.getProperty(rt, "buffer").asObject(rt).getArrayBuffer(rt);
    const auto offset = static_cast<size_t>(view.getProperty(rt, "byteOffset").asNumber());
    const auto length = static_cast<size_t>(view.getProperty(rt, "byteLength").asNumber());
    const uint8_t *data = buffer.data(rt) + offset;
    return SchemeResponse{200, "application/octet-stream", std::vector<uint8_t>(data, data + length)};
}

// A file of the page: a directory names its index.html, and no path leaves the page's directory.
SchemeResponse pageFile(const std::string &pageDir, const std::string &path) {
    if (path.find("..") != std::string::npos) return SchemeResponse{404, "text/plain", {}};
    std::filesystem::path file = pageDir + path;
    std::error_code error;
    if (std::filesystem::is_directory(file, error)) file /= "index.html";
    // A device, such as Windows' CON, or a pipe would hold the read up.
    if (!std::filesystem::is_regular_file(file, error)) return SchemeResponse{404, "text/plain", {}};
    std::ifstream stream(file, std::ios::binary);
    if (!stream) return SchemeResponse{404, "text/plain", {}};
    std::ostringstream content;
    content << stream.rdbuf();
    return SchemeResponse{200, mimeTypeOf(file), bytesOf(content.str())};
}

}  // namespace

std::string mimeTypeOf(const std::filesystem::path &file) {
    std::string extension = file.extension().string();
    std::transform(extension.begin(), extension.end(), extension.begin(), [](unsigned char c) { return static_cast<char>(std::tolower(c)); });
    const auto mime = extension.empty() ? MIME_TYPES.end() : MIME_TYPES.find(extension.substr(1));
    return mime == MIME_TYPES.end() ? "application/octet-stream" : mime->second;
}

std::string errorReply(const std::string &message, const std::string &name) {
    const auto escaped = [](const std::string &text) {
        std::string out;
        for (const char c : validUtf8(text)) {
            if (static_cast<unsigned char>(c) < 0x20) {
                out += ' ';
                continue;
            }
            if (c == '"' || c == '\\') out += '\\';
            out += c;
        }
        return out;
    };
    return "[1,{\"name\":\"" + escaped(name) + "\",\"message\":\"" + escaped(message) + "\"}]";
}

std::string readFile(const std::string &path) {
    std::ifstream file(path, std::ios::binary);
    if (!file) throw std::runtime_error("cannot read " + path);
    std::ostringstream text;
    text << file.rdbuf();
    return text.str();
}

void JsThread::start(Task boot) {
    thread_ = std::thread([this, boot = std::move(boot)] { loop(boot); });
}

void JsThread::post(Task task) {
    {
        std::lock_guard<std::mutex> lock(mutex_);
        tasks_.push_back(std::move(task));
    }
    wake_.notify_one();
}

void JsThread::postAfter(double ms, Task task) {
    {
        std::lock_guard<std::mutex> lock(mutex_);
        timers_.emplace(Clock::now() + std::chrono::microseconds(static_cast<long long>(ms * 1000)), std::move(task));
    }
    wake_.notify_one();
}

void JsThread::stop() {
    {
        std::lock_guard<std::mutex> lock(mutex_);
        stopping_ = true;
    }
    wake_.notify_one();
    if (thread_.joinable()) thread_.join();
}

JsThread::Task JsThread::next() {
    std::unique_lock<std::mutex> lock(mutex_);
    for (;;) {
        if (!tasks_.empty()) {
            Task task = std::move(tasks_.front());
            tasks_.pop_front();
            return task;
        }
        if (!timers_.empty() && timers_.begin()->first <= Clock::now()) {
            Task task = std::move(timers_.begin()->second);
            timers_.erase(timers_.begin());
            return task;
        }
        if (stopping_) return nullptr;
        if (timers_.empty()) {
            wake_.wait(lock);
        } else {
            wake_.wait_until(lock, timers_.begin()->first);
        }
    }
}

void JsThread::loop(const Task &boot) {
    auto config = ::hermes::vm::RuntimeConfig::Builder().withMicrotaskQueue(true).withES6BlockScoping(true).build();
    runtime_ = facebook::hermes::makeHermesRuntime(config);
    run(boot);
    while (Task task = next()) run(task);
}

void JsThread::postOrRun(Task task) {
    if (std::this_thread::get_id() != thread_.get_id()) {
        post(std::move(task));
        return;
    }
    run(task, false);
}

void JsThread::run(const Task &task, bool drains) {
    try {
        task(*runtime_);
        while (drains && !runtime_->drainMicrotasks()) {
        }
    } catch (const jsi::JSError &error) {
        std::fprintf(stderr, "crossbind: %s\n%s\n", error.getMessage().c_str(), error.getStack().c_str());
    } catch (const std::exception &error) {
        std::fprintf(stderr, "crossbind: %s\n", error.what());
    }
}

Value::Bytes Core::Reply::takeFrame() {
    if (!frame) throw std::invalid_argument("crossbind: no frame body for this call");
    auto bytes = std::move(*frame);
    frame.reset();
    return bytes;
}

void Core::installHostFunctions(jsi::Runtime &rt) {
    setFunction(rt, "__host_log", 2, [](jsi::Runtime &rt, const jsi::Value &, const jsi::Value *args, size_t) {
        const std::string level = args[0].asString(rt).utf8(rt);
        std::FILE *out = level == "warn" || level == "error" ? stderr : stdout;
        std::fprintf(out, "%s\n", args[1].asString(rt).utf8(rt).c_str());
        std::fflush(out);
        return jsi::Value::undefined();
    });
    setFunction(rt, "__host_timer", 2, [this](jsi::Runtime &rt, const jsi::Value &, const jsi::Value *args, size_t) {
        const double id = args[0].asNumber();
        js_.postAfter(args[1].asNumber(), [id](jsi::Runtime &rt) {
            rt.global().getPropertyAsFunction(rt, "__host_timer_fire").call(rt, id);
        });
        return jsi::Value::undefined();
    });
    setFunction(rt, "__host_b64encode", 3, [](jsi::Runtime &rt, const jsi::Value &, const jsi::Value *args, size_t) {
        const auto buffer = args[0].asObject(rt).getArrayBuffer(rt);
        const auto offset = static_cast<size_t>(args[1].asNumber());
        const auto length = static_cast<size_t>(args[2].asNumber());
        return jsi::Value(rt, jsi::String::createFromAscii(rt, toBase64(buffer.data(rt) + offset, length)));
    });
    setFunction(rt, "__host_b64decode", 1, [](jsi::Runtime &rt, const jsi::Value &, const jsi::Value *args, size_t) {
        auto bytes = fromBase64(args[0].asString(rt).utf8(rt));
        return jsi::Value(rt, jsi::ArrayBuffer(rt, std::make_shared<VectorBuffer>(std::move(bytes))));
    });
    // A function a page passed: the page's id, and the page's id of the function.
    setFunction(rt, "__host_page_function", 2, [this](jsi::Runtime &rt, const jsi::Value &, const jsi::Value *args, size_t) {
        return pageFunction(rt, static_cast<long long>(args[0].asNumber()), static_cast<long long>(args[1].asNumber()));
    });
    // Only materialize the body in Hermes for frames whose JS decoder needs it.
    setFunction(rt, "__host_frame_buffer", 1, [this](jsi::Runtime &rt, const jsi::Value &, const jsi::Value *args, size_t) {
        auto bytes = replies_.at(args[0].asString(rt).utf8(rt)).takeFrame();
        return jsi::Value(rt, jsi::ArrayBuffer(rt, std::make_shared<VectorBuffer>(std::move(bytes))));
    });
    // The optional sixth argument is the host bundle's identity marker for a whole-frame attachment.
    setFunction(rt, "__app_call", 5, [this](jsi::Runtime &rt, const jsi::Value &, const jsi::Value *args, size_t count) {
        std::string call = args[0].asString(rt).utf8(rt);
        if (replies_.count(call) > 0) {
            callApp(rt, std::move(call), args[1].asString(rt).utf8(rt), args[2], static_cast<long long>(args[3].asNumber()),
                args[4].isBool() && args[4].getBool(), count > 5 && args[5].isObject() ? &args[5] : nullptr,
                count > 6 && args[6].isBool() && args[6].getBool());
        }
        return jsi::Value::undefined();
    });
    // A page's cancel of its call: the reply's call of the cancel's message, the page's id of the call, and whether the
    // call came in a frame.
    setFunction(rt, "__app_cancel", 3, [this](jsi::Runtime &rt, const jsi::Value &, const jsi::Value *args, size_t) {
        cancelCall(args[0].asString(rt).utf8(rt), static_cast<long long>(args[1].asNumber()), args[2].isBool() && args[2].getBool());
        return jsi::Value::undefined();
    });
    setFunction(rt, "__host_reply", 2, [this](jsi::Runtime &rt, const jsi::Value &, const jsi::Value *args, size_t) {
        reply(args[0].asString(rt).utf8(rt), args[1].asString(rt).utf8(rt));
        return jsi::Value::undefined();
    });
}

void Core::reply(const std::string &call, const std::string &text) {
    const auto pending = replies_.find(call);
    if (pending == replies_.end()) return;
    const ReplyFn reply = std::move(pending->second.answer);
    replies_.erase(pending);
    reply(text);
}

std::optional<Core::TokenOwner> Core::ownerOfToken(const std::string &token) {
    std::lock_guard<std::mutex> lock(tokensMutex_);
    const auto owner = tokens_.find(token);
    if (owner == tokens_.end()) return std::nullopt;
    return owner->second;
}

std::string Core::refusalOf(const TokenOwner &owner, const std::string &origin) {
    if (owner.origin != "app" && !servedOrigin(owner.origin)) return "crossbind: the origin " + owner.origin + " has ended";
    // A token goes with its origin's top frame alone, which the webview names where it tells the sender.
    if (!origin.empty() && !(owner.origin == "app" ? isAppOrigin(origin) : origin == servedOriginOf(owner.origin))) {
        return "crossbind: this message does not carry the page's token";
    }
    const auto channel = channels_.find(owner.window);
    if (channel == channels_.end() || channel->second.origin != owner.origin) return "crossbind: the page that made the call went away";
    return "";
}

std::optional<uint64_t> Core::windowOfPage(long long page) const {
    for (const auto &[window, channel] : channels_) {
        if (channel.page == page) return window;
    }
    return std::nullopt;
}

void Core::callApp(jsi::Runtime &rt, std::string call, const std::string &name, const jsi::Value &options, long long id, bool wantsMessages,
    const jsi::Value *marker, bool byteGroups) {
    const uint64_t window = replies_.at(call).window;
    const long long page = channels_[window].page;
    // Whether the page that made the call still shows: a reload or the window's close let it go.
    const auto isShown = [this, window, page] {
        const auto channel = channels_.find(window);
        return channel != channels_.end() && channel->second.page == page;
    };
    PageCall answers;
    // The JS thread encodes the result as the page decodes it, after the messages before it have joined the pushes. A
    // failure tells their count too, as the page takes them before it.
    answers.answer = [this, call, window, page, id, isShown, byteGroups](Failure failure, Value result, double sent, std::shared_ptr<void> slot) {
        js_.post([this, call, window, page, id, isShown, byteGroups, failure = std::move(failure), result = std::move(result), sent,
                     slot = std::move(slot)](jsi::Runtime &rt) mutable {
            // The module has taken the reply. A continuation can now submit another job.
            slot.reset();
            if (!isShown()) {
                reply(call, errorReply("crossbind: the page that made the call went away"));
                return;
            }
            channels_[window].openCalls.erase(id);
            if (failure) {
                reply(call, countedReply(errorReply(*failure), sent));
                return;
            }
            try {
                const auto pending = replies_.find(call);
                if (pending == replies_.end()) return;
                const bool direct = pending->second.direct && !sent;
                const auto sendBytes = [&](Value::Bytes bytes) {
                    auto respond = std::move(pending->second.direct);
                    replies_.erase(pending);
                    respond(SchemeResponse{200, "application/octet-stream", std::move(bytes)});
                };
                auto answer = rt.global().getPropertyAsFunction(rt, "__crossbind_answered");
                if (byteGroups && result.isArray()) {
                    const auto &items = result.asArray();
                    if (auto group = groupedBytes(items, direct)) {
                        if (group->framed) {
                            // The envelope owns every byte. Drop our references to
                            // the worker's parts before entering the transport.
                            result = Value{};
                            return sendBytes(std::move(group->bytes));
                        }
                        jsi::Array lengths(rt, items.size());
                        for (size_t i = 0; i < items.size(); ++i)
                            lengths.setValueAtIndex(rt, i, static_cast<double>(items[i].asBytes().size()));
                        jsi::Object handle(rt);
                        handle.setNativeState(rt, std::make_shared<ByteResult>(Value(std::move(group->bytes))));
                        answer.call(rt, jsi::String::createFromUtf8(rt, call), std::move(handle), sent, static_cast<double>(page), true,
                            std::move(lengths));
                        return;
                    }
                }
                if (result.isBytes() && result.asBytes().size() >= answer.getProperty(rt, "bigResultBytes").asNumber()) {
                    if (direct && !byteGroups && result.asBytes().size() <= maxDirectBytes)
                        return sendBytes(RegistryAccess::takeBytes(std::move(result)));
                    jsi::Object handle(rt);
                    handle.setNativeState(rt, std::make_shared<ByteResult>(std::move(result)));
                    answer.call(rt, jsi::String::createFromUtf8(rt, call), std::move(handle), sent, static_cast<double>(page), true);
                } else {
                    answer.call(rt, jsi::String::createFromUtf8(rt, call), jsiOf(rt, std::move(result)), sent, static_cast<double>(page));
                }
            } catch (const std::exception &error) {
                reply(call, countedReply(errorReply(error.what()), sent));
            }
        });
    };
    if (wantsMessages) {
        // A message the page cannot be given still counts, as null.
        answers.message = [this, page, id, isShown](Value message) {
            js_.post([this, page, id, isShown, message = std::move(message)](jsi::Runtime &rt) mutable {
                if (!isShown()) return;
                const jsi::Function deliver = rt.global().getPropertyAsFunction(rt, "__crossbind_message");
                try {
                    deliver.call(rt, static_cast<double>(page), static_cast<double>(id), jsiOf(rt, std::move(message)));
                } catch (const std::exception &error) {
                    std::fprintf(stderr, "crossbind: a message of the call %lld reached the page as null: %s\n", id, error.what());
                    deliver.call(rt, static_cast<double>(page), static_cast<double>(id), jsi::Value::null());
                }
            });
        };
    }
    answers.page = static_cast<uint64_t>(page);
    answers.window = window;
    answers.role = channels_[window].role;
    answers.label = channels_[window].label;
    // Release the temporary Value before dispatch so a single input can transfer its storage.
    auto state = pageCall(rt, name, options, std::move(answers),
        {marker, marker ? Value(replies_.at(call).takeFrame()) : Value()});
    if (!state) return;
    Channel &channel = channels_[window];
    if (channel.cancelledEarly.erase(id) > 0) {
        if (app::cancelCall(state)) reply(call, abortReply(name));
        return;
    }
    channel.openCalls.insert_or_assign(id, OpenCall{state, std::move(call), name});
    runCall(std::move(state));
}

// Far more than a page cancels of calls still on their way.
constexpr size_t MAX_EARLY_CANCELS = 1000;

void Core::cancelCall(const std::string &call, long long id, bool isFramed) {
    const auto message = replies_.find(call);
    if (message == replies_.end()) return;
    Channel &channel = channels_[message->second.window];
    const auto open = channel.openCalls.find(id);
    if (open == channel.openCalls.end()) {
        // A call that came as a message came before its cancel, which the page sends no more once it has its answer.
        if (isFramed && channel.cancelledEarly.size() < MAX_EARLY_CANCELS) channel.cancelledEarly.insert(id);
        return;
    }
    const OpenCall cancelled = std::move(open->second);
    channel.openCalls.erase(open);
    const std::shared_ptr<StateOf<Call>> state = cancelled.state.lock();
    if (state && app::cancelCall(state)) reply(cancelled.reply, abortReply(cancelled.name));
}

void Core::cancelOpenCalls(Channel &channel) {
    const auto open = std::move(channel.openCalls);
    channel.openCalls.clear();
    channel.cancelledEarly.clear();
    for (const auto &[id, call] : open) {
        const std::shared_ptr<StateOf<Call>> state = call.state.lock();
        if (state && app::cancelCall(state)) reply(call.reply, abortReply(call.name));
    }
}

std::string Core::addWindow(uint64_t window) {
    js_.post([this, window](jsi::Runtime &) { channels_[window]; });
    return tokenOf(window, "app");
}

std::string Core::tokenOf(uint64_t window, const std::string &origin) {
    std::lock_guard<std::mutex> lock(tokensMutex_);
    const auto known = tokenOf_.find({window, origin});
    if (known != tokenOf_.end()) return known->second;
    const std::string token = randomToken();
    tokens_[token] = TokenOwner{window, origin};
    tokenOf_[{window, origin}] = token;
    return token;
}

std::string Core::boot(std::string bundle, const std::string &sourceUrl, const std::string &dataPath) {
    std::promise<std::string> booted;
    js_.start([&](jsi::Runtime &rt) {
        try {
            installHostFunctions(rt);
            rt.evaluateJavaScript(std::make_shared<jsi::StringBuffer>(std::move(bundle)), sourceUrl);
            emscripten::internal::_embind_initialize_bindings(rt, dataPath);
            rt.global().getPropertyAsFunction(rt, "__crossbind_start").call(rt);
            booted.set_value("");
        } catch (const jsi::JSError &error) {
            booted.set_value(error.getMessage() + "\n" + error.getStack());
        } catch (const std::exception &error) {
            booted.set_value(error.what());
        }
    });
    const std::string error = booted.get_future().get();
    // The app's native code reaches the page through the module once it has started, and its thread is known: what it
    // sent before goes first.
    if (error.empty()) {
        std::lock_guard<std::mutex> lock(earlyMutex);
        for (auto &early : earlyEvents) postEvent(std::move(early.event), std::move(early.json), early.isHeld, early.reach, early.page);
        earlyEvents.clear();
        running = this;
    }
    return error;
}

void Core::receive(std::string origin, std::string message, ReplyFn reply) {
    js_.post([this, origin = std::move(origin), message = std::move(message), reply = std::move(reply)](jsi::Runtime &rt) {
        const std::optional<TokenOwner> owner = ownerOfToken(message.substr(0, TOKEN_LENGTH));
        if (!owner) {
            reply(errorReply("crossbind: this message does not carry the page's token"));
            return;
        }
        if (const std::string refusal = refusalOf(*owner, origin); !refusal.empty()) {
            reply(errorReply(refusal));
            return;
        }
        const Channel &channel = channels_[owner->window];
        const std::string call = std::to_string(nextReply_++);
        replies_.emplace(call, Reply{reply, owner->window});
        try {
            rt.global().getPropertyAsFunction(rt, "__crossbind_receive")
                .call(rt, jsi::String::createFromUtf8(rt, call), jsi::String::createFromUtf8(rt, message.substr(TOKEN_LENGTH)),
                    static_cast<double>(channel.page), jsi::String::createFromUtf8(rt, channel.role));
        } catch (const std::exception &error) {
            replies_.erase(call);
            reply(errorReply(error.what()));
        }
    });
}

void Core::serve(SchemeRequest request, SchemeRespond answer) {
    if (const std::string name = nameOfHost(request.host); !name.empty()) {
        serveServed(name, std::move(request), std::move(answer));
        return;
    }
    if (!isAppHost(request.host)) {
        answer(SchemeResponse{404, "text/plain", bytesOf("crossbind: the app serves no origin " + request.host)});
        return;
    }
    SchemeRespond respond = !corsOrigin.empty() ? SchemeRespond([answer = std::move(answer), origin = corsOrigin](SchemeResponse response) {
        response.headers.emplace_back("Access-Control-Allow-Origin", origin);
        response.headers.emplace_back("Access-Control-Expose-Headers", "*");
        answer(std::move(response));
    })
                                                : std::move(answer);
    // A dev server's page asks first for a request with headers of its own, as a route's Range is in some webviews.
    if (!corsOrigin.empty() && request.method == "OPTIONS") {
        SchemeResponse allowed{204, "text/plain", {}};
        allowed.headers.emplace_back("Access-Control-Allow-Methods", "GET, HEAD, POST");
        allowed.headers.emplace_back("Access-Control-Allow-Headers", "*");
        respond(std::move(allowed));
        return;
    }
    // Every platform gives the path as the URL has it, which is decoded here alone.
    std::optional<std::string> path = decodedPath(request.path);
    if (!path) {
        respond(SchemeResponse{400, "text/plain", bytesOf("crossbind: the request's path holds a NUL")});
        return;
    }
    request.path = std::move(*path);
    if (request.path.compare(0, 5, "/ext/") == 0) {
        serveRoute(std::move(request), std::move(respond));
        return;
    }
    const auto route = ROUTES.find(request.path);
    if (route == ROUTES.end()) {
        const std::string used = usedPage();
        respond(pageFile(used.empty() ? pageDir_ : used, request.path));
        return;
    }
    // An Android page's bytes come over its port, of no URL, which its token alone names.
    const std::string origin = request.host.empty() ? "" : "app";
    serveCall(std::move(request), std::move(respond), route->second, origin);
}

void Core::serveServed(const std::string &name, SchemeRequest request, SchemeRespond respond) {
    std::optional<std::string> path = decodedPath(request.path);
    if (!path) {
        respond(SchemeResponse{400, "text/plain", bytesOf("crossbind: the request's path holds a NUL")});
        return;
    }
    request.path = std::move(*path);
    const std::optional<ServedOrigin> served = servedOrigin(name);
    if (!served) {
        respond(SchemeResponse{404, "text/plain", bytesOf("crossbind: the origin " + name + " is not served")});
        return;
    }
    if (request.path.rfind(std::string(CALLS_PREFIX) + "/b/", 0) == 0) {
        const auto route = ROUTES.find(request.path.substr(CALLS_PREFIX.size()));
#if defined(__ANDROID__)
        // An Android page's calls and their bytes travel over its port alone.
        const bool isRefused = true;
#else
        const bool isRefused = route == ROUTES.end();
#endif
        if (isRefused) {
            respond(SchemeResponse{404, "text/plain", bytesOf("crossbind: the origin " + name + " serves no " + request.path)});
            return;
        }
        serveCall(std::move(request), std::move(respond), route->second, name);
        return;
    }
    answerOriginRequest(name, served->handler, std::move(request), std::move(respond));
}

// The token names the window whose page asks, and the origin it is of, which the request's must be, where known.
void Core::serveCall(SchemeRequest request, SchemeRespond respond, const std::string &function, const std::string &origin) {
    const std::string query = "&" + request.query + "&";
    const size_t at = query.find("&t=");
    const std::string token = at == std::string::npos ? "" : query.substr(at + 3, query.find('&', at + 3) - at - 3);
    js_.post([this, token, function, origin, request = std::move(request), respond = std::move(respond)](jsi::Runtime &rt) mutable {
        const std::optional<TokenOwner> owner = ownerOfToken(token);
        if (!owner || (!origin.empty() && owner->origin != origin)) {
            respond(SchemeResponse{403, "text/plain", bytesOf("crossbind: this request does not carry the page's token")});
            return;
        }
        if (const std::string refusal = refusalOf(*owner, ""); !refusal.empty()) {
            respond(SchemeResponse{403, "text/plain", bytesOf(refusal)});
            return;
        }
        if (function == "__crossbind_frame") {
            serveFrame(rt, owner->window, std::move(request), std::move(respond));
            return;
        }
        try {
            respond(binaryCall(rt, function, request, channels_[owner->window].page));
        } catch (const std::exception &error) {
            respond(SchemeResponse{500, "text/plain", bytesOf(error.what())});
        }
    });
}

// A frame answers once its message has, which a call of the app's functions does later. On the JS thread.
void Core::serveFrame(jsi::Runtime &rt, uint64_t window, SchemeRequest request, SchemeRespond respond) {
    const std::string call = std::to_string(nextReply_++);
#ifdef __ANDROID__
    if (request.body.size() >= FrameSpare::minimum && request.body.size() <= NativeBuffer::budgetBytes() / 4
        && frameSpare.observe(request.body.size()))
        js_.postAfter(FrameSpare::lifetime.count(), [](jsi::Runtime &) { frameSpare.expire(); });
#endif
    const double length = static_cast<double>(request.body.size());
    replies_.emplace(call, Reply{[respond](const std::string &text) { respond(SchemeResponse{200, "application/json", bytesOf(text)}); },
        window, std::move(request.body), request.query.find("&reply=bytes&") != std::string::npos ? respond : SchemeRespond{}});
    try {
        rt.global().getPropertyAsFunction(rt, "__crossbind_frame")
            .call(rt, jsi::String::createFromUtf8(rt, call), jsi::String::createFromUtf8(rt, request.query), length,
                static_cast<double>(channels_[window].page), jsi::String::createFromUtf8(rt, channels_[window].role));
    } catch (const std::exception &error) {
        if (replies_.erase(call) > 0) respond(SchemeResponse{500, "text/plain", bytesOf(error.what())});
    }
}

void Core::reset(uint64_t window, const std::string &url) {
    const PageOrigin origin = pageOriginOf(url);
    const Page page = newPage(window, origin.role, origin.origin, origin.label);
    // After the calls the page before made, which the module's thread takes in order, and before the new page's.
    js_.post([this, window, page, origin](jsi::Runtime &rt) {
        const auto open = channels_.find(window);
        if (open == channels_.end()) return;
        Channel &channel = open->second;
        const long long before = channel.page;
        channel.page = static_cast<long long>(page.id());
        channel.origin = origin.origin;
        channel.role = origin.role;
        channel.label = origin.label;
        channel.pageFunctions.clear();
        // The page before's calls reach no page: each that waits is cancelled, and so is each of its dialogs.
        cancelOpenCalls(channel);
        if (before != 0) pageGone(static_cast<uint64_t>(before));
        pageStarted(page);
        if (before != 0) rt.global().getPropertyAsFunction(rt, "__crossbind_gone").call(rt, static_cast<double>(before));
    });
}

void Core::closed(uint64_t window) {
    js_.post([this, window](jsi::Runtime &rt) {
        const auto open = channels_.find(window);
        if (open == channels_.end()) return;
        const long long page = open->second.page;
        cancelOpenCalls(open->second);
        if (page != 0) pageGone(static_cast<uint64_t>(page));
        channels_.erase(open);
        {
            std::lock_guard<std::mutex> lock(tokensMutex_);
            for (auto token = tokens_.begin(); token != tokens_.end();) token = token->second.window == window ? tokens_.erase(token) : std::next(token);
            for (auto known = tokenOf_.begin(); known != tokenOf_.end();) known = known->first.first == window ? tokenOf_.erase(known) : std::next(known);
        }
        if (page != 0) rt.global().getPropertyAsFunction(rt, "__crossbind_gone").call(rt, static_cast<double>(page));
    });
}

void Core::ended(const std::string &name) {
    js_.post([this, name](jsi::Runtime &) {
        for (auto &[window, channel] : channels_) {
            if (channel.origin != name) continue;
            cancelOpenCalls(channel);
            if (channel.page != 0) pageGone(static_cast<uint64_t>(channel.page));
        }
    });
}

void Core::postEvent(std::string event, std::string json, bool isHeld, Reach reach, uint64_t page) {
    // The pages in front as it is sent, for one that reaches the front one alone.
    std::vector<uint64_t> front = isHeld || reach == Reach::frontPage ? frontPages() : std::vector<uint64_t>{};
    js_.postOrRun([event = std::move(event), json = std::move(json), isHeld, reach, page, front = std::move(front)](jsi::Runtime &rt) {
        // The host bundle takes null for every page, a page's id for one, and the pages in front for the front one.
        jsi::Value pages = jsi::Value::null();
        if (isHeld || reach == Reach::frontPage) {
            jsi::Array ordered(rt, front.size());
            for (size_t i = 0; i < front.size(); i += 1) ordered.setValueAtIndex(rt, i, static_cast<double>(front[i]));
            pages = jsi::Value(rt, ordered);
        } else if (reach == Reach::onePage) {
            pages = static_cast<double>(page);
        }
        rt.global().getPropertyAsFunction(rt, "__crossbind_event")
            .call(rt, jsi::String::createFromUtf8(rt, event), jsi::String::createFromUtf8(rt, json), isHeld, pages);
    });
}

// A function the page passed, as the module holds it. It counts the messages that passed it to this one, which the
// page, told the count once Hermes collects it, takes from its own, so that a message still on its way keeps it.
struct Core::PageFunction {
    PageFunction(Core *core, long long page, long long id) : core(core), page(page), id(id) {}
    PageFunction(const PageFunction &) = delete;
    PageFunction &operator=(const PageFunction &) = delete;
    ~PageFunction() { core->dropped(page, id, passed); }

    Core *core;
    long long page;
    long long id;
    double passed = 0;
};

jsi::Value Core::pageFunction(jsi::Runtime &rt, long long page, long long id) {
    const std::optional<uint64_t> window = windowOfPage(page);
    if (!window) throw std::runtime_error("crossbind: the page that passed the function went away");
    auto &functions = channels_[*window].pageFunctions;
    const auto held = functions.find(id);
    if (held != functions.end()) {
        const std::shared_ptr<PageFunction> state = held->second.first.lock();
        jsi::Value function = held->second.second.lock(rt);
        if (state && function.isObject()) {
            state->passed += 1;
            return function;
        }
    }
    auto state = std::make_shared<PageFunction>(this, page, id);
    state->passed = 1;
    jsi::Function function = jsi::Function::createFromHostFunction(rt, jsi::PropNameID::forAscii(rt, "pageFunction"), 0,
        [this, state](jsi::Runtime &rt, const jsi::Value &, const jsi::Value *args, size_t count) {
            if (!windowOfPage(state->page)) return jsi::Value::undefined();
            std::vector<jsi::Value> forwarded;
            forwarded.reserve(count + 2);
            forwarded.emplace_back(static_cast<double>(state->page));
            forwarded.emplace_back(static_cast<double>(state->id));
            for (size_t i = 0; i < count; i += 1) forwarded.emplace_back(rt, args[i]);
            rt.global().getPropertyAsFunction(rt, "__crossbind_called").call(rt, static_cast<const jsi::Value *>(forwarded.data()), forwarded.size());
            return jsi::Value::undefined();
        });
    functions.insert_or_assign(id, std::make_pair(std::weak_ptr<PageFunction>(state), jsi::WeakObject(rt, function)));
    return jsi::Value(rt, function);
}

// Hermes collects functions while JS runs, so the page hears of one in a task of its own.
void Core::dropped(long long page, long long id, double passed) {
    js_.post([this, page, id, passed](jsi::Runtime &rt) {
        const std::optional<uint64_t> window = windowOfPage(page);
        if (!window) return;
        auto &functions = channels_[*window].pageFunctions;
        const auto held = functions.find(id);
        if (held != functions.end() && held->second.first.expired()) functions.erase(held);
        rt.global().getPropertyAsFunction(rt, "__crossbind_dropped").call(rt, static_cast<double>(page), static_cast<double>(id), passed);
    });
}

void closeChannel(uint64_t window) {
    if (Core *core = running.load()) core->closed(window);
}

void endCallsOf(const std::string &name) {
    if (Core *core = running.load()) core->ended(name);
}

void postEvent(std::string event, std::string json, bool isHeld, Reach reach, uint64_t page) {
    if (Core *core = running.load()) {
        core->postEvent(std::move(event), std::move(json), isHeld, reach, page);
        return;
    }
    std::lock_guard<std::mutex> lock(earlyMutex);
    if (Core *core = running.load()) core->postEvent(std::move(event), std::move(json), isHeld, reach, page);
    else earlyEvents.push_back({std::move(event), std::move(json), isHeld, reach, page});
}

}  // namespace crossbind::app
