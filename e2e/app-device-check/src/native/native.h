#ifndef DEVICE_CHECK_NATIVE_H
#define DEVICE_CHECK_NATIVE_H

#include <string>

// The project's native code: one function whose answer the page prints at its top.
class Native {
public:
    static std::string answer();
};

#endif
