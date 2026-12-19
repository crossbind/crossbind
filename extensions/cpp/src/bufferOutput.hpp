// Injected only into opted-in pointer bridges. Inline registration keeps one
// entry when several independent translation units include this helper.
#ifdef __EMSCRIPTEN__
#include <emscripten/em_asm.h>
#endif

namespace crossbind {
#ifdef __EMSCRIPTEN__
using BufferArgument = const emscripten::val &;
#else
using BufferArgument = const facebook::jsi::Value &;
#endif

inline unsigned char *ownedBufferData(const PointerHandle &handle, const char *operation, size_t count) {
    checkedOffset(handle, operation, 0, count);
    // Only allocBuffer has a known byte capacity and the untyped storage tag.
    // Borrowed pointers, pointer slots and C strings cannot be sized this way.
    if (!handle->storage || handle->pointee != &pointeeTag<void> ||
        reinterpret_cast<std::uintptr_t>(handle->storage.get()) != handle->address)
        throw std::invalid_argument("crossbind: expected an owned buffer from allocBuffer");
    return reinterpret_cast<unsigned char *>(handle->address);
}

template<bool write>
inline int copyBufferRange(PointerHandle handle, BufferArgument argument, int offset, int length) {
    const char *operation = write ? "writeBufferFrom" : "readBufferInto";
    const auto count = checkedSize(length, operation);
    const auto start = checkedSize(offset, operation);
    auto *data = ownedBufferData(handle, operation, count);
    if (write) checkWritable(handle, operation);
#ifdef __EMSCRIPTEN__
    // Never retain a heap view across memory growth. Return failure to C++
    // so a JS exception cannot skip destruction of the pointer handle.
    const int copied = EM_ASM_INT({
        try {
            const buffer = Emval.toValue($0);
            // A page can pass its buffer to Wasm in another realm. The
            // intrinsic getters check the backing store across realms and
            // ignore shadowing properties on the instance.
            const proto = ArrayBuffer.prototype;
            const capacity = Object.getOwnPropertyDescriptor(proto, "byteLength").get.call(buffer);
            const resizable = Object.getOwnPropertyDescriptor(proto, "resizable");
            if ((resizable && resizable.get.call(buffer)) || $1 + $2 > capacity) return 0;
            const address = $3 >>> 0;
            const view = new Uint8Array(buffer, $1, $2);
            if ($4) HEAPU8.set(view, address);
            else view.set(HEAPU8.subarray(address, address + $2));
            return 1;
        } catch (error) {
            return 0;
        }
    }, argument.as_handle(), start, count, data, static_cast<int>(write));
    if (!copied) throw std::invalid_argument("crossbind: expected a valid buffer range");
#else
    auto &rt = *emscripten::jsRuntime;
    if (!argument.isObject() || !argument.getObject(rt).isArrayBuffer(rt))
        throw std::invalid_argument("crossbind: expected an ArrayBuffer");
    auto buffer = argument.getObject(rt).getArrayBuffer(rt);
    const auto capacity = buffer.size(rt);
    if (start > capacity || count > capacity - start)
        throw std::invalid_argument("crossbind: invalid buffer range");
    if (count) {
        auto *bytes = buffer.data(rt) + start;
        if (write) std::memmove(data, bytes, count);
        else std::memmove(bytes, data, count);
    }
#endif
    return length;
}

inline void registerBufferOutput() {
    emscripten::function("__crossbindReadBufferInto", &copyBufferRange<false>);
    emscripten::function("__crossbindWriteBufferFrom", &copyBufferRange<true>);
}
inline emscripten::internal::InitFunc bufferOutputInit(registerBufferOutput);
}  // namespace crossbind
