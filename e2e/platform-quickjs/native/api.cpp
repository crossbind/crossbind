#include "api.hpp"
#include <algorithm>
#include <limits>
#include <stdexcept>

int quickjs_api::cppTotal(int left, int right) {
    const auto sum = static_cast<long long>(left) + right;
    if (sum < std::numeric_limits<int>::min() || sum > std::numeric_limits<int>::max())
        throw std::overflow_error("C++ overflow");
    return static_cast<int>(sum);
}

std::string quickjs_api::cppText(const std::string &value) {
    if (value.empty()) throw std::invalid_argument("C++ empty input");
    return "C++ " + value;
}

std::vector<uint8_t> quickjs_api::cppXor(std::vector<uint8_t> value, int mask) {
    if (mask < 0 || mask > 255) throw std::invalid_argument("C++ invalid mask");
    for (auto &byte : value) byte ^= static_cast<uint8_t>(mask);
    return value;
}

std::vector<uint8_t> quickjs_api::cppReverse(const std::vector<uint8_t> &value) {
    return {value.rbegin(), value.rend()};
}

std::vector<int> quickjs_api::cppScan(const std::vector<int> &values) {
    std::vector<int> sums;
    for (int value : values) sums.push_back(cppTotal(sums.empty() ? 0 : sums.back(), value));
    return sums;
}

std::vector<std::string> quickjs_api::cppReverseLabels(std::vector<std::string> values) {
    std::reverse(values.begin(), values.end());
    return values;
}

static int liveCounters = 0;

int quickjs_api::cppLiveCounters() { return liveCounters; }

quickjs_api::CppCounter::CppCounter(int initial) : value(initial) {
    if (initial < 0) throw std::invalid_argument("C++ invalid initial value");
    ++liveCounters;
}

quickjs_api::CppCounter::~CppCounter() { --liveCounters; }
int quickjs_api::CppCounter::add(int delta) { return value = cppTotal(value, delta); }
int quickjs_api::CppCounter::apply(const std::vector<int> &changes) {
    int result = value;
    for (int delta : changes) result = cppTotal(result, delta);
    return value = result;
}
int quickjs_api::CppCounter::currentValue() const { return value; }

static int liveSteps = 0;
int quickjs_api::cppLiveSteps() { return liveSteps; }

quickjs_api::CppStepCounter::CppStepCounter(int initial, int step) : CppCounter(initial), step(step) {
    if (step == 0) throw std::invalid_argument("C++ invalid step");
    ++liveSteps;
}
quickjs_api::CppStepCounter::~CppStepCounter() { --liveSteps; }
int quickjs_api::CppStepCounter::advance() { return add(step); }
