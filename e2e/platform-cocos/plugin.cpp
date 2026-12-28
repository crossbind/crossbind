#include "bindings/jswrapper/SeApi.h"
#include "plugins/Plugins.h"
#include "callbacks.h"

namespace {
bool installProbe(se::Object *global) {
    se::Value existing;
    if (global->getProperty("crossbindProbe", &existing)) return false;
    se::HandleObject api(se::Object::createPlainObject());
    return !api.isEmpty() && api->defineFunction("add", crossbind::add)
           && api->defineFunction("copy", crossbind::copy)
           && global->setProperty("crossbindProbe", se::Value(api));
}

void loadProbe() {
    // The engine deduplicates permanent callbacks and reruns them after script restart.
    se::ScriptEngine::getInstance()->addPermanentRegisterCallback(installProbe);
}
} // namespace

CC_PLUGIN_ENTRY(crossbind_probe, loadProbe)
