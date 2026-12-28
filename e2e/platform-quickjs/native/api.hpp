#pragma once
#include <cstdint>
#include <string>
#include <vector>

namespace quickjs_api {
    int cppTotal(int left, int right);
    std::string cppText(const std::string &value);
    std::vector<uint8_t> cppXor(std::vector<uint8_t> value, int mask);
    std::vector<uint8_t> cppReverse(const std::vector<uint8_t> &value);
    std::vector<int> cppScan(const std::vector<int> &values);
    std::vector<std::string> cppReverseLabels(std::vector<std::string> values);

    int cppLiveCounters();
    class CppCounter {
        int value;
    public:
        explicit CppCounter(int initial);
        ~CppCounter();
        int add(int delta);
        int apply(const std::vector<int> &changes);
        int currentValue() const;
    };

    int cppLiveSteps();
    class CppStepCounter : public CppCounter {
        int step;
    public:
        CppStepCounter(int initial, int step);
        ~CppStepCounter();
        int advance();
    };
}
