#pragma once

#include <string>
#include <vector>

// The planets weightOn knows, the nearest to the sun first.
std::vector<std::string> planets();

// What a scale from Earth reads on a planet, for something that weighs kg here.
double weightOn(const std::string &planet, double kg);
