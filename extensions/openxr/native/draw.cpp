#include "gl.hpp"
#include "draw.hpp"
#include "mesh.hpp"

#include <cstddef>
#include <stdexcept>

namespace crossbind::xr {
namespace {

#if defined(GL_ES_VERSION_3_0)
constexpr auto version = "#version 300 es\nprecision highp float;\nprecision highp int;\n";
#else
constexpr auto version = "#version 330 core\n";
#endif

constexpr auto vertex = R"(
layout(location=0) in vec3 position;
layout(location=1) in vec3 color;
layout(location=2) in vec4 glyph;
uniform mat4 camera;
out vec2 pixel;
flat out uvec2 bits;
flat out vec3 tint;
void main() {
    gl_Position = camera * vec4(position, 1.0);
    pixel = glyph.xy;
    bits = uvec2(glyph.zw);
    tint = color;
}
)";

constexpr auto fragment = R"(
in vec2 pixel;
flat in uvec2 bits;
flat in vec3 tint;
out vec4 result;
void main() {
    // A solid face has no glyph bits. Empty pixels leave the depth buffer untouched.
    if (any(notEqual(bits, uvec2(0)))) {
        ivec2 p = ivec2(floor(pixel));
        if (p.x < 0 || p.x >= 5 || p.y < 0 || p.y >= 7) discard;
        uint mask = p.y < 4 ? bits.x : bits.y;
        if ((mask & (1u << ((p.y % 4) * 5 + 4 - p.x))) == 0u) discard;
    }
    result = vec4(tint, 1.0);
}
)";

struct Shader {
    GLuint name;
    Shader(GLenum type, const char* source) : name(glCreateShader(type)) {
        if (!name) throw std::runtime_error("OpenXR could not create a shader");
        const char* parts[] = {version, source};
        glShaderSource(name, 2, parts, nullptr);
        glCompileShader(name);
        GLint compiled = 0;
        glGetShaderiv(name, GL_COMPILE_STATUS, &compiled);
        if (!compiled) {
            char log[2048]{};
            glGetShaderInfoLog(name, sizeof(log), nullptr, log);
            glDeleteShader(name);
            throw std::runtime_error(std::string("OpenXR shader compilation failed: ") + log);
        }
    }
    ~Shader() { glDeleteShader(name); }
};

GLuint linkProgram() {
    const Shader vert(GL_VERTEX_SHADER, vertex), frag(GL_FRAGMENT_SHADER, fragment);
    const GLuint program = glCreateProgram();
    glAttachShader(program, vert.name);
    glAttachShader(program, frag.name);
    glLinkProgram(program);
    GLint linked = 0;
    glGetProgramiv(program, GL_LINK_STATUS, &linked);
    if (!linked) {
        char log[2048]{};
        glGetProgramInfoLog(program, sizeof(log), nullptr, log);
        glDeleteProgram(program);
        throw std::runtime_error(std::string("OpenXR program link failed: ") + log);
    }
    return program;
}

} // namespace

Draw::Draw() : program_(linkProgram()) {
    camera_ = glGetUniformLocation(program_, "camera");
    glGenVertexArrays(1, &array_);
    glGenBuffers(1, &buffer_);
    glBindVertexArray(array_);
    glBindBuffer(GL_ARRAY_BUFFER, buffer_);
    auto attribute = [](GLuint index, GLint size, std::size_t offset) {
        glEnableVertexAttribArray(index);
        glVertexAttribPointer(index, size, GL_FLOAT, GL_FALSE, sizeof(Vertex), reinterpret_cast<const void*>(offset));
    };
    attribute(0, 3, offsetof(Vertex, position));
    attribute(1, 3, offsetof(Vertex, color));
    attribute(2, 4, offsetof(Vertex, glyph));
    glBindVertexArray(0);
    glEnable(GL_DEPTH_TEST);
    glDisable(GL_CULL_FACE);
}

Draw::~Draw() {
    glUseProgram(0);
    glDeleteVertexArrays(1, &array_);
    glDeleteBuffers(1, &buffer_);
    glDeleteProgram(program_);
}

void Draw::draw(const std::shared_ptr<const Scene>& scene, const XrView& eye, bool passthrough) {
    // Both eyes and all frames share one GPU buffer until a new immutable snapshot arrives.
    if (scene != last_) {
        auto vertices = triangulate(*scene);
        count_ = static_cast<GLsizei>(vertices.size());
        appendPointer(vertices);
        pointerCount_ = static_cast<GLsizei>(vertices.size()) - count_;
        glBindBuffer(GL_ARRAY_BUFFER, buffer_);
        glBufferData(GL_ARRAY_BUFFER, vertices.size() * sizeof(Vertex), vertices.data(), GL_DYNAMIC_DRAW);
        if (glGetError() != GL_NO_ERROR) throw std::runtime_error("OpenXR scene upload failed");
        clear_ = linearColor(scene->background);
        last_ = scene;
    }
    if (passthrough) glClearColor(0, 0, 0, 0);
    else glClearColor(clear_[0], clear_[1], clear_[2], 1);
    glClear(GL_COLOR_BUFFER_BIT | GL_DEPTH_BUFFER_BIT);
    glUseProgram(program_);
    glUniformMatrix4fv(camera_, 1, GL_FALSE, viewProjection(eye).data());
    glBindVertexArray(array_);
    glDrawArrays(GL_TRIANGLES, 0, count_);
    for (std::size_t i = 0; i < aims_; ++i) {
        glUniformMatrix4fv(camera_, 1, GL_FALSE, viewProjection(eye, hands_[i]).data());
        glDrawArrays(GL_TRIANGLES, count_, pointerCount_);
    }
    glBindVertexArray(0);
}

} // namespace crossbind::xr
