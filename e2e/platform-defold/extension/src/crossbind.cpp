#define DLIB_LOG_DOMAIN "CrossbindProbe"
#include <dmsdk/extension/extension.hpp>
#include "probe.h"

static int32_t Integer(lua_State* state, int index) {
    luaL_checktype(state, index, LUA_TNUMBER);
    const lua_Number n = lua_tonumber(state, index);
    if (!(n >= INT32_MIN && n <= INT32_MAX) || n != static_cast<int32_t>(n)) {
        luaL_argerror(state, index, "expected a signed 32-bit integer");
    }
    return static_cast<int32_t>(n);
}

static int Add(lua_State* state) {
    const int32_t left = Integer(state, 1);
    const int32_t right = Integer(state, 2);
    lua_pushnumber(state, static_cast<lua_Number>(probe_add(left, right)));
    return 1;
}

static int PushBytes(lua_State* state) {
    const Buffer* bytes = static_cast<const Buffer*>(lua_touserdata(state, 1));
    lua_pushlstring(state, bytes->len ? reinterpret_cast<const char*>(bytes->data) : "", bytes->len);
    return 1;
}

static int Copy(lua_State* state) {
    luaL_checktype(state, 1, LUA_TSTRING);
    size_t length;
    const char* input = lua_tolstring(state, 1, &length);
    Buffer output = {};
    // Prepare the protected call before borrowing producer memory. A Lua allocation
    // error while copying into a Lua string must still return ownership to the producer.
    lua_pushcfunction(state, PushBytes);
    lua_pushlightuserdata(state, &output);
    if (probe_copy(reinterpret_cast<const uint8_t*>(input), length, &output) != OK) {
        return luaL_error(state, "probe_copy failed");
    }
    const int error = lua_pcall(state, 1, 1, 0);
    probe_free(&output);
    return error ? lua_error(state) : 1;
}

static dmExtension::Result Initialize(dmExtension::Params* params) {
    static const luaL_Reg functions[] = {{"add", Add}, {"copy", Copy}, {nullptr, nullptr}};
    luaL_register(params->m_L, "crossbind", functions);
    lua_pop(params->m_L, 1);
    return dmExtension::RESULT_OK;
}

static dmExtension::Result RegisterProbe(dmExtension::HExtension extension) {
    dmExtension::SetInitializeFn(extension, Initialize);
    return dmExtension::RESULT_OK;
}

DM_DECLARE_EXTENSION(CrossbindProbe, RegisterProbe, 0);
