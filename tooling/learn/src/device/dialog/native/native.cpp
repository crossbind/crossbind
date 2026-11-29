#include "native.h"

std::string greeting(const std::string &name, int hour) {
    const char *part = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";
    return "Good " + std::string(part) + ", " + name + "!";
}
