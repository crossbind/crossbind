#include "echo.h"
#include <stdexcept>

int cppHalf(int value) {
    if (value % 2 != 0) throw std::invalid_argument("expected an even number");
    return value / 2;
}

std::string cppEcho(const std::string& text) {
    return text;
}

unsigned int cppByteSum(const std::vector<unsigned char>& bytes) {
    unsigned int sum = 0;
    for (unsigned char byte : bytes) sum += byte;
    return sum;
}
