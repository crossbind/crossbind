#include "native.h"

#include <stdexcept>
#include <utility>

std::string roman(int year) {
    if (year < 1 || year > 3999) throw std::out_of_range("Roman numerals go from 1 to 3999.");
    static const std::pair<int, const char *> numerals[] = {
        {1000, "M"}, {900, "CM"}, {500, "D"}, {400, "CD"}, {100, "C"}, {90, "XC"}, {50, "L"},
        {40, "XL"},  {10, "X"},   {9, "IX"},  {5, "V"},    {4, "IV"},  {1, "I"},
    };
    std::string out;
    for (const auto &[value, letters] : numerals) {
        for (; year >= value; year -= value) out += letters;
    }
    return out;
}
