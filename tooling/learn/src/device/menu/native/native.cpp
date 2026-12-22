#include "native.h"

#include <stdexcept>
#include <utility>

// Each planet's gravity, as a share of the Earth's.
static const std::pair<const char *, double> gravities[] = {
    {"Mercury", 0.378}, {"Venus", 0.907},  {"Mars", 0.377},    {"Jupiter", 2.36},
    {"Saturn", 0.916},  {"Uranus", 0.889}, {"Neptune", 1.12},
};

std::vector<std::string> planets() {
    std::vector<std::string> names;
    for (const auto &[name, gravity] : gravities) names.push_back(name);
    return names;
}

double weightOn(const std::string &planet, double kg) {
    for (const auto &[name, gravity] : gravities) {
        if (planet == name) return kg * gravity;
    }
    throw std::invalid_argument("No gravity known for " + planet);
}
