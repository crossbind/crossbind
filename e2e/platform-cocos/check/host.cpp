#include <node.h>
#include "callbacks.h"

NODE_MODULE_INIT() {
    NODE_SET_METHOD(exports, "add", crossbind::add);
    NODE_SET_METHOD(exports, "copy", crossbind::copy);
}
