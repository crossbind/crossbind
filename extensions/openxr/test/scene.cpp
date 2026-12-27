#include "../native/mesh.hpp"
#include <cassert>
#include <cmath>
#include <numbers>

using namespace crossbind::xr;

constexpr float quarter = std::numbers::pi_v<float> / 2;
constexpr float rootHalf = std::numbers::sqrt2_v<float> / 2;
constexpr XrPosef forward{{0, 0, 0, 1}, {}};
constexpr XrPosef left{{0, rootHalf, 0, rootHalf}, {}};

static bool close(float a, float b) {
    return std::abs(a-b) < 1e-5f;
}

// Multiply the column-major shader input by a position and perform the perspective divide.
static Vec3 project(const XrView& eye, Vec3 v, XrPosef model = forward) {
    const auto matrix = viewProjection(eye, model);
    auto clip = [&](int row) {
        return matrix[row]*v[0] + matrix[row+4]*v[1] + matrix[row+8]*v[2] + matrix[row+12];
    };
    return {clip(0)/clip(3), clip(1)/clip(3), clip(2)/clip(3)};
}

static void camera() {
    XrView eye{XR_TYPE_VIEW, nullptr, forward, {-quarter/2, quarter/2, quarter/2, -quarter/2}};
    assert(close(project(eye, {0, 0, -0.05f})[2], -1));
    assert(close(project(eye, {0, 0, -1000})[2], 1));
    eye.pose.position.x = -0.032f;
    assert(close(project(eye, {0, 0, -2})[0], 0.016f));
    eye.pose.position.x = 0.032f;
    assert(close(project(eye, {0, 0, -2})[0], -0.016f));
    eye.pose = forward;
    eye.fov.angleRight = std::atan(0.5f);
    eye.fov.angleDown = -std::atan(0.75f);
    assert(close(project(eye, {1, 0, -2})[0], 1));
    assert(close(project(eye, {0, -1.5f, -2})[1], -1));
    eye.pose = left;
    eye.pose.position = {1, 2, 3};
    const auto point = project(eye, {-1, 2, 3});
    assert(close(point[0], 1.0f/3) && close(point[1], -1.0f/7));
    // An aim pointer that follows the camera faces forward in eye coordinates.
    const auto pointer = project(eye, {0, 0, -2}, eye.pose);
    assert(close(pointer[0], point[0]) && close(pointer[1], point[1]));
}

static void selection() {
    Object box{"cube", "box", {0, 0, -2}, {}, {1, 1, 1}, "#ffaa00", ""};
    Object text{"title", "text", {0, 0, -1}, {}, {0.5f}, "#ffffff", "A B"};
    assert(pick({{box, text}}, forward) == "title");
    assert(pick({{text, box}}, forward) == "title");
    assert(pick({{box}}, left).empty());
    box.position = {-2, 0, 0};
    assert(pick({{box}}, left) == "cube");
    box.position = {0.8f, 0, -2};
    box.size = {0.1f, 2, 0.2f};
    assert(pick({{box}}, forward).empty());
    box.rotation = {0, 0, quarter};
    assert(pick({{box}}, forward) == "cube");
    text.position[0] = 0.44f;
    assert(pick({{text}}, forward) == "title");
    text.position[0] = 0.46f;
    assert(pick({{text}}, forward).empty());
    for (float z : {2.0f, -0.01f, -1001.0f}) {
        text.position = {0, 0, z};
        assert(pick({{text}}, forward).empty());
    }
    text.position = {0, 0, -1};
    text.text.clear();
    assert(pick({{text}}, forward).empty());
}

static void geometry() {
    const auto color = linearColor("#0080ff");
    assert(color[0] == 0 && close(color[1], 0.21586f) && color[2] == 1);
    const Object box{"cube", "box", {0, 0, -2}, {0, 0, quarter}, {2, 1, 0.5f}, "#ff0000", ""};
    const auto cube = triangulate({{box}});
    assert(cube.size() == 36);
    for (const auto& v : cube) {
        assert(close(std::abs(v.position[0]), 0.5f) && close(std::abs(v.position[1]), 1));
        assert(close(std::abs(v.position[2]+2), 0.25f));
        assert(v.color[0] > 0 && v.color[1] == 0 && v.color[2] == 0);
    }
    Object text{"title", "text", {0, 0, -1}, {}, {1}, "#ffffff", "A B"};
    auto glyphs = triangulate({{text}});
    assert(glyphs.size() == 12);
    assert(close(glyphs.front().position[0], -0.9f) && close(glyphs[8].position[0], 0.9f));
    text.text.clear();
    for (char c = '!'; c <= '~'; ++c) text.text += c;
    glyphs = triangulate({{text}});
    assert(glyphs.size() == text.text.size()*6);
    for (const auto& v : glyphs) assert(v.glyph[2] || v.glyph[3]);
}

int main() {
    camera();
    selection();
    geometry();
}
