// Exercise crossbind's real Registry, Page, Call, Value and cancellation handling
// with a hardware-free render loop. Keep extension.cpp in this translation unit
// so the test can create page messages exactly as the app's host does.
#include "../../app/cpp/src/extension.cpp"
#include "scene.hpp"
#include "session.hpp"
#include <cassert>
#include <future>

namespace app = crossbind::app;
using crossbind::Call;
using crossbind::Value;
using namespace std::chrono_literals;
using Object = Value::Object;
using Array = Value::Array;
void crossbind_extension_openxr(crossbind::Registry&);
std::string resourceDir() { return "resources"; }
bool crossbind::app::isLabel(const std::string& value) { return value == "app"; }

static std::atomic<bool> asleep = false;

bool crossbind::xr::hasHeadset(const Options& options) {
    return options.files == "resources/ext/openxr";
}

void crossbind::xr::runSession(const Options& options, const Callbacks& callbacks) {
    if (!options.handTracking) throw std::runtime_error("no headset");
    if (!options.panels.empty()) {
        assert(options.panels.size() == 1);
        const auto& p = options.panels.front();
        assert(p.width == 1 && p.height == 1 && p.pixels[2] == 123);
        assert(p.size.width == 0.4f && p.pose.position.z == -1.5f && p.pose.orientation.y > 0.7f);
    }
    callbacks.started(!options.panels.empty());
    std::shared_ptr<const Scene> previous;
    while (!callbacks.stopped()) {
        auto scene = callbacks.scene();
        if (scene != previous && !scene->objects.empty()) {
            assert(scene->background == "#012345" && scene->objects[0].size[0] == 0.2f);
            callbacks.select(scene->objects[0].id);
        }
        previous = scene;
        if (!asleep) callbacks.frame(12.5);
        std::this_thread::yield();
    }
}

struct Request {
    using State = app::StateOf<Call>;
    std::shared_ptr<State> state = std::make_shared<State>();
    std::promise<Value> promise;
    std::future<Value> future = promise.get_future();

    Request(std::string name, Value options = {}, uint64_t page = 1, std::function<void(Value)> message = {}) {
        state->name = "openxr." + name;
        state->page = page;
        state->role = "app";
        state->options = options;
        state->message = std::move(message);
        state->answer = [this](auto error, Value value, auto, auto) {
            if (error) promise.set_exception(std::make_exception_ptr(std::runtime_error(*error)));
            else promise.set_value(value);
        };
        app::runCall(state);
    }

    Value result() {
        assert(future.wait_for(2s) == std::future_status::ready);
        return future.get();
    }
    void fails(const char* substring) {
        try { result(); assert(false); }
        catch (const std::runtime_error& e) { assert(std::string(e.what()).find(substring) != std::string::npos); }
    }
};

int main() {
    auto registry = app::RegistryAccess::of("openxr", Object{{"handTracking", true}}, {}, {});
    crossbind_extension_openxr(registry);
    assert(Request("supported").result().asBool());
    Request("start", Object{{"passthrough", true}}).fails("passthrough");
    Request("start").fails("no headset");
    {
        const Object panel{{"id", "status"}, {"size", Array{0.4, 0.2}}, {"position", Array{0, 1, -1.5}},
            {"rotation", Array{0, 1.5707963, 0}}, {"width", 1}, {"height", 1}, {"pixels", Value::Bytes{0, 0, 123, 255}}};
        auto options = [](Array panels) { return Object{{"handTracking", true}, {"panels", std::move(panels)}}; };
        Request("start", options({panel, panel})).fails("unique panel");
        Request("start", options(Array(5, panel))).fails("four panels");
        auto bad = panel;
        bad.back().second = Value::Bytes{0, 0};
        Request("start", options({bad})).fails("RGBA");
        std::promise<std::string> ready;
        Request session("start", options({panel}), 1, [&](Value value) {
            assert(value["compositionLayers"].asBool());
            ready.set_value(value["session"].asString());
        });
        Request("end", Object{{"session", ready.get_future().get()}}).result();
        session.result();
    }
    auto scene = [](const std::string& id, const Array& objects) {
        return Object{{"session", id}, {"scene", Object{{"background", "#012345"}, {"objects", objects}}}};
    };
    // Exercise re-entry, including the race between completion and a fresh start.
    for (int i = 0; i < 20; ++i) {
        std::promise<std::string> started, picked;
        auto selected = picked.get_future();
        Request session("start", Object{{"handTracking", true}}, 1, [&](Value value) {
            if (value["session"].isString()) started.set_value(value["session"].asString());
            else picked.set_value(value["select"].asString());
        });
        auto id = started.get_future().get();
        assert(Request("supported").result().asBool());
        Request("start").fails("already has");
        Request("end", Object{{"session", id}}, 2).fails("belong");
        Request("end", Object{{"session", "old"}}).fails("belong");
        Object box{{"id", "cube"}, {"type", "box"}, {"size", Array{0.2, 0.2, 0.2}}, {"color", "#f6af00"},
            {"position", Array{0, 1, -2}}, {"rotation", Array{0, 0, 0}}};
        Request("render", scene(id, Array{box, box})).fails("unique id");
        Request("render", scene(id, Array(1025))).fails("1024");
        Request("render", scene(id, Array{box})).result();
        assert(selected.wait_for(2s) == std::future_status::ready && selected.get() == "cube");
        Request("frame", Object{{"session", id}}, 2).fails("belong");
        assert(Request("frame", Object{{"session", id}}).result().asNumber() == 12.5);
        // A sleeping headset leaves the page waiting. The session's end answers it.
        asleep = true;
        std::this_thread::sleep_for(1ms);
        Request waiting("frame", Object{{"session", id}});
        assert(waiting.future.wait_for(5ms) == std::future_status::timeout);
        Request("frame", Object{{"session", id}}).fails("already waits");
        Request("end", Object{{"session", id}}).result();
        assert(waiting.result().isNull());
        session.result();
        asleep = false;
        assert(Request("frame", Object{{"session", id}}).result().isNull());
        Request("render", scene(id, Array{box})).fails("ended");
    }
    std::promise<void> ready;
    Request session("start", Object{{"handTracking", true}}, 1, [&](Value) { ready.set_value(); });
    ready.get_future().get();
    assert(app::cancelCall(session.state));
    crossbind::hooks().quits.front().second();
}
