// Plays Godot games with the engine the app carries, in a process of their own.
#include "crossbind/extension.h"

#include <memory>
#include <stdexcept>
#include <string>
#include <vector>

using crossbind::Call;
using crossbind::Value;

namespace {

void callJava(const char *function, Value::Object options, Call call) {
    auto asked = std::make_shared<Call>(std::move(call));
    crossbind::android::callJava("godot", function, std::move(options), [asked](std::optional<std::string> failure, Value result) {
        if (failure) asked->reject(*failure);
        else asked->resolve(std::move(result));
    });
}

}  // namespace

void crossbind_extension_godot(crossbind::Registry &registry) {
    const Value options = registry.options();
    std::vector<std::string> roles{"app"};
    if (options["preview"].asBool(false)) roles.emplace_back("project-xr");
    registry.function("godot.play", roles, [engine = options["engine"].asString(), vr = options["vr"].asBool()](Call call) {
        const Value &given = call.options();
        const std::string made = given["engine"].asString(engine);
        if (made != engine) throw std::runtime_error("crossbind: this game is made with Godot " + made + ", and this app plays games made with Godot " + engine + ".");
        Value::Object game{{"vr", vr}};
        for (const char *file : {"pack", "settings", "actions"}) {
            if (!given[file].isNull()) game.emplace_back(file, given[file]);
        }
        callJava("play", std::move(game), std::move(call));
    });
    registry.function("godot.report", roles, [](Call call) { callJava("report", {}, std::move(call)); });
}
