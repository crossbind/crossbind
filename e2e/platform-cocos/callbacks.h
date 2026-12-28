#pragma once

#include <cstring>
#include <v8.h>
#include "host/probe.h"

// Creator 3.8.7's V8 JSB accepts v8::FunctionCallback directly. No persistent
// handles or native pointers survive a call or move to a second JS context.
namespace crossbind {
using Args = const v8::FunctionCallbackInfo<v8::Value> &;

inline void fail(Args args, const char *message) {
    auto *isolate = args.GetIsolate();
    isolate->ThrowException(v8::Exception::TypeError(v8::String::NewFromUtf8(isolate, message).ToLocalChecked()));
}

inline void add(Args args) {
    if (args.Length() != 2 || !args[0]->IsInt32() || !args[1]->IsInt32()) {
        return fail(args, "add expects two int32 values");
    }
    const auto result = probe_add(args[0].As<v8::Int32>()->Value(), args[1].As<v8::Int32>()->Value());
    args.GetReturnValue().Set(static_cast<double>(result));
}

inline void copy(Args args) {
    if (args.Length() != 1 || !args[0]->IsUint8Array()) return fail(args, "copy expects a Uint8Array");
    const auto view = args[0].As<v8::Uint8Array>();
    const auto bytes = view->Buffer();
    if (bytes->WasDetached()) return fail(args, "copy received a detached buffer");
    const auto input = bytes->GetBackingStore();
    const auto length = view->ByteLength();
    const auto *start = length ? static_cast<const uint8_t *>(input->Data()) + view->ByteOffset() : nullptr;
    Buffer slot{};
    if (probe_copy(start, length, &slot) != OK) return fail(args, "probe_copy failed");
    auto output = v8::ArrayBuffer::New(args.GetIsolate(), length);
    if (length) std::memcpy(output->GetBackingStore()->Data(), slot.data, length);
    probe_free(&slot);
    args.GetReturnValue().Set(v8::Uint8Array::New(output, 0, length));
}
} // namespace crossbind
