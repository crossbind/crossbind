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

GLuint linkProgram(const char* vertexSource, const char* fragmentSource) {
    const Shader vert(GL_VERTEX_SHADER, vertexSource), frag(GL_FRAGMENT_SHADER, fragmentSource);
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

// Render each static UI image once into a composition swapchain when available.
// The same shader draws the panel into each eye if the runtime cannot supply a layer.
struct DrawPanels {
    struct Image {
        XrPosef pose;
        XrExtent2Df size;
        GLuint texture = 0;
    };
    std::vector<Image> images;
    const GLuint program = linkProgram(R"(
uniform mat4 camera;
out vec2 uv;
void main() {
    vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
    gl_Position = camera * vec4(2.0 * corner - 1.0, 0.0, 1.0);
    uv = vec2(corner.x, 1.0 - corner.y);
}
)", R"(
uniform sampler2D imageMap;
in vec2 uv;
out vec4 result;
void main() {
    vec4 color = texture(imageMap, uv);
    result = vec4(color.rgb * color.a, color.a);
}
)");
    const GLint camera = glGetUniformLocation(program, "camera");
    ~DrawPanels() {
        for (const auto& image : images) glDeleteTextures(1, &image.texture);
        glDeleteProgram(program);
    }

    void upload(const Panel& panel) {
        auto& image = images.emplace_back(Image{panel.pose, panel.size});
        glGenTextures(1, &image.texture);
        glBindTexture(GL_TEXTURE_2D, image.texture);
        glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MIN_FILTER, GL_LINEAR);
        glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MAG_FILTER, GL_LINEAR);
        glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_S, GL_CLAMP_TO_EDGE);
        glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_T, GL_CLAMP_TO_EDGE);
        glTexImage2D(GL_TEXTURE_2D, 0, GL_SRGB8_ALPHA8, panel.width, panel.height, 0, GL_RGBA, GL_UNSIGNED_BYTE, panel.pixels.data());
        glBindTexture(GL_TEXTURE_2D, 0);
        if (glGetError() != GL_NO_ERROR) throw std::runtime_error("OpenXR panel upload failed");
    }

    void draw(GLuint array, size_t index, const XrView* eye) const {
        const auto& image = images.at(index);
        std::array<float, 16> matrix{1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1};
        if (eye) {
            matrix = viewProjection(*eye, image.pose);
            for (int i = 0; i < 4; ++i) {
                matrix[i] *= image.size.width * 0.5f;
                matrix[4+i] *= image.size.height * 0.5f;
            }
            glEnable(GL_BLEND);
            glBlendFunc(GL_ONE, GL_ONE_MINUS_SRC_ALPHA);
        }
        glEnable(GL_CULL_FACE);
        glDisable(GL_DEPTH_TEST);
        glUseProgram(program);
        glUniformMatrix4fv(camera, 1, GL_FALSE, matrix.data());
        glBindVertexArray(array);
        glBindTexture(GL_TEXTURE_2D, image.texture);
        glDrawArrays(GL_TRIANGLE_STRIP, 0, 4);
        glBindTexture(GL_TEXTURE_2D, 0);
        glBindVertexArray(0);
        glEnable(GL_DEPTH_TEST);
        glDisable(GL_CULL_FACE);
        glDisable(GL_BLEND);
    }
};

void Draw::setPanels(const std::vector<Panel>& panels) {
    panels_.reset();
    if (panels.empty()) return;
    panels_ = std::make_shared<DrawPanels>();
    for (const auto& panel : panels) panels_->upload(panel);
}

void Draw::panel(size_t index) {
    panels_->draw(array_, index, nullptr);
}

Draw::Draw() : program_(linkProgram(vertex, fragment)) {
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
    if (panels_) {
        for (size_t i = 0; i < panels_->images.size(); ++i) panels_->draw(array_, i, &eye);
    }
    glBindVertexArray(0);
}

} // namespace crossbind::xr
