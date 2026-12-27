#pragma once

#if defined(__ANDROID__) || defined(XR_USE_PLATFORM_ANDROID)
#include <GLES3/gl3.h>
#elif defined(_WIN32)
#ifndef NOMINMAX
#define NOMINMAX
#endif
#include <windows.h>
#include <GL/gl.h>
#include <GL/glext.h>

namespace crossbind::xr {

// opengl32.dll exposes OpenGL 1.1. Newer entry points belong to the rendering
// context's driver and are resolved on its thread after wglMakeCurrent.
#define CROSSBIND_XR_GL_FUNCTIONS(X) \
    X(glCreateShader, CREATESHADER) \
    X(glShaderSource, SHADERSOURCE) \
    X(glCompileShader, COMPILESHADER) \
    X(glGetShaderiv, GETSHADERIV) \
    X(glGetShaderInfoLog, GETSHADERINFOLOG) \
    X(glDeleteShader, DELETESHADER) \
    X(glCreateProgram, CREATEPROGRAM) \
    X(glAttachShader, ATTACHSHADER) \
    X(glLinkProgram, LINKPROGRAM) \
    X(glGetProgramiv, GETPROGRAMIV) \
    X(glGetProgramInfoLog, GETPROGRAMINFOLOG) \
    X(glDeleteProgram, DELETEPROGRAM) \
    X(glUseProgram, USEPROGRAM) \
    X(glGetUniformLocation, GETUNIFORMLOCATION) \
    X(glUniformMatrix4fv, UNIFORMMATRIX4FV) \
    X(glGenVertexArrays, GENVERTEXARRAYS) \
    X(glBindVertexArray, BINDVERTEXARRAY) \
    X(glDeleteVertexArrays, DELETEVERTEXARRAYS) \
    X(glGenBuffers, GENBUFFERS) \
    X(glBindBuffer, BINDBUFFER) \
    X(glBufferData, BUFFERDATA) \
    X(glDeleteBuffers, DELETEBUFFERS) \
    X(glVertexAttribPointer, VERTEXATTRIBPOINTER) \
    X(glEnableVertexAttribArray, ENABLEVERTEXATTRIBARRAY) \
    X(glGenFramebuffers, GENFRAMEBUFFERS) \
    X(glBindFramebuffer, BINDFRAMEBUFFER) \
    X(glDeleteFramebuffers, DELETEFRAMEBUFFERS) \
    X(glCheckFramebufferStatus, CHECKFRAMEBUFFERSTATUS) \
    X(glFramebufferTexture2D, FRAMEBUFFERTEXTURE2D) \
    X(glGenRenderbuffers, GENRENDERBUFFERS) \
    X(glBindRenderbuffer, BINDRENDERBUFFER) \
    X(glRenderbufferStorage, RENDERBUFFERSTORAGE) \
    X(glFramebufferRenderbuffer, FRAMEBUFFERRENDERBUFFER) \
    X(glDeleteRenderbuffers, DELETERENDERBUFFERS)

#define CROSSBIND_XR_DECLARE_GL(name, upper) inline thread_local PFNGL##upper##PROC name = nullptr;
CROSSBIND_XR_GL_FUNCTIONS(CROSSBIND_XR_DECLARE_GL)
#undef CROSSBIND_XR_DECLARE_GL

}  // namespace crossbind::xr
#else
#error "crossbind OpenXR requires Android or Windows"
#endif
