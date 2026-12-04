#include "native.h"

std::string Native::answer() {
    const int product = 6 * 7;
    return "6 * 7 = " + std::to_string(product) + ", from the project's C++";
}
