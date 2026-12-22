#include "native.h"

#include <cctype>

std::string morse(const std::string &word) {
    static const char *letters[] = {
        ".-",   "-...", "-.-.", "-..",  ".",   "..-.", "--.",  "....", "..",   ".---", "-.-",  ".-..", "--",
        "-.",   "---",  ".--.", "--.-", ".-.", "...",  "-",    "..-",  "...-", ".--",  "-..-", "-.--", "--..",
    };
    std::string out;
    for (unsigned char c : word) {
        if (!std::isalpha(c)) continue;
        if (!out.empty()) out += ' ';
        out += letters[std::toupper(c) - 'A'];
    }
    return out;
}
