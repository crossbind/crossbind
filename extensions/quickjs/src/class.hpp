#pragma once
#include "quickjs.h"
#include <cstddef>
#include <memory>

struct Export {
    const char *name;
    JSCFunction *fn;
    int arity;
    JSValue (*bind)(JSContext *, const Export &) = nullptr;
};

template<class T> static void destroy(T *object) { delete object; }

// One QuickJS class ID per native type. Each context gets a fresh constructor and prototype.
template<class T, void (*release)(T *) = destroy<T>>
struct Native {
    using Type = T;
    static inline JSClassID id = JS_INVALID_CLASS_ID;

    static T *get(JSContext *ctx, JSValueConst self) {
        auto *object = static_cast<T *>(JS_GetOpaque(self, id));
        if (!object) JS_ThrowTypeError(ctx, JS_GetClassID(self) == id ? "Object disposed" : "Invalid receiver");
        return object;
    }

    static void finalize(JSRuntime *, JSValue self) {
        if (auto *object = static_cast<T *>(JS_GetOpaque(self, id))) release(object);
    }

    static JSValue dispose(JSContext *ctx, JSValueConst self, int argc, JSValueConst *) {
        if (argc) return JS_ThrowTypeError(ctx, "Expected 0 arguments");
        if (JS_GetClassID(self) != id) return JS_ThrowTypeError(ctx, "Invalid receiver");
        if (auto *object = static_cast<T *>(JS_GetOpaque(self, id))) {
            JS_SetOpaque(self, nullptr);
            release(object);
        }
        return JS_UNDEFINED;
    }

    static JSValue adopt(JSContext *ctx, JSValueConst target, T *object) {
        // Reading new.target.prototype can throw. Transfer ownership only after allocation succeeds.
        std::unique_ptr<T, decltype(release)> owned(object, release);
        JSValue proto = JS_GetPropertyStr(ctx, target, "prototype");
        if (JS_IsException(proto)) return JS_EXCEPTION;
        JSValue self = JS_IsObject(proto) ? JS_NewObjectProtoClass(ctx, proto, id) : JS_NewObjectClass(ctx, id);
        JS_FreeValue(ctx, proto);
        if (!JS_IsException(self)) JS_SetOpaque(self, owned.release());
        return self;
    }

    template<size_t N>
    static JSValue bind(JSContext *ctx, const Export &item, const Export (&methods)[N], JSClassID base = JS_INVALID_CLASS_ID) {
        JSRuntime *rt = JS_GetRuntime(ctx);
        if (!id) JS_NewClassID(&id);
        if (!JS_IsRegisteredClass(rt, id)) {
            JSClassDef definition{};
            definition.class_name = item.name;
            definition.finalizer = finalize;
            if (JS_NewClass(rt, id, &definition) < 0) return JS_ThrowInternalError(ctx, "Class registration failed");
        }
        JSValue proto = JS_NewObject(ctx);
        if (JS_IsException(proto)) return JS_EXCEPTION;
        for (const auto &method : methods) {
            JSValue fn = JS_NewCFunction(ctx, method.fn, method.name, method.arity);
            if (JS_IsException(fn) || JS_DefinePropertyValueStr(ctx, proto, method.name, fn,
                    JS_PROP_CONFIGURABLE | JS_PROP_WRITABLE) < 0) {
                JS_FreeValue(ctx, proto);
                return JS_EXCEPTION;
            }
        }
        JSValue ctor = JS_NewCFunction2(ctx, item.fn, item.name, item.arity, JS_CFUNC_constructor, 0);
        if (JS_IsException(ctor) || JS_SetConstructor(ctx, ctor, proto) < 0) {
            JS_FreeValue(ctx, ctor);
            JS_FreeValue(ctx, proto);
            return JS_EXCEPTION;
        }
        if (base) {
            JSValue parent = JS_GetClassProto(ctx, base);
            JSValue parentCtor = JS_GetPropertyStr(ctx, parent, "constructor");
            const bool ok = !JS_IsException(parentCtor) && JS_SetPrototype(ctx, proto, parent) >= 0
                && JS_SetPrototype(ctx, ctor, parentCtor) >= 0;
            JS_FreeValue(ctx, parentCtor);
            JS_FreeValue(ctx, parent);
            if (!ok) {
                JS_FreeValue(ctx, ctor);
                JS_FreeValue(ctx, proto);
                return JS_EXCEPTION;
            }
        }
        JS_SetClassProto(ctx, id, proto);
        return ctor;
    }
};

// A base method accepts only registered derived receivers. Let C++ adjust the pointer,
// but always destroy the concrete type, including for Base.prototype.dispose.call(derived).
template<class Base, class... Children>
struct Family : Base {};

template<class Base, class Child, class... Others>
struct Family<Base, Child, Others...> : Base {
    using Rest = Family<Base, Others...>;

    static typename Base::Type *get(JSContext *ctx, JSValueConst self) {
        if (JS_GetClassID(self) == Child::id) return Child::get(ctx, self);
        return Rest::get(ctx, self);
    }

    static JSValue dispose(JSContext *ctx, JSValueConst self, int argc, JSValueConst *argv) {
        if (JS_GetClassID(self) == Child::id) return Child::dispose(ctx, self, argc, argv);
        return Rest::dispose(ctx, self, argc, argv);
    }
};
