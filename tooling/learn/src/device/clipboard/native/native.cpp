#include "native.h"

#include <cctype>

std::string slug(const std::string &title) {
    std::string out;
    bool isGap = false;
    for (unsigned char c : title) {
        if (!std::isalnum(c)) {
            isGap = true;
            continue;
        }
        if (isGap && !out.empty()) out += '-';
        out += static_cast<char>(std::tolower(c));
        isGap = false;
    }
    return out;
}
