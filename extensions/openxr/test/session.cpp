// Exercise the real render loop through the same typed dispatch table as a device.
// No headset or GL context is needed to catch regressions in timing or ownership.
#include "graphics.hpp"
#include "draw.hpp"
#include "session.hpp"

#include <cassert>
#include <cstring>
#include <stdexcept>
#include <string_view>

using namespace crossbind::xr;

namespace {
struct Runtime {
    bool started = false, stop = false, fail = false, hands = false, missingFeature = false;
    int event = 0, frames = 0, begun = 0, ended = 0, draws = 0, binds = 0, releases = 0, selected = 0;
    int paths = 0, chains = 0;
    bool panels = false, layerLimit = false, failStatic = false;
    int ticks = 0, discarded = 0, panelBinds = 0, panelReleases = 0, panelWrites = 0;
    size_t fallback = 0;
    bool quads() const { return panels && !layerLimit && !failStatic; }
    std::string destroyed;
} runtime;

template<class T>
T handle(int id = 1) { return reinterpret_cast<T>(static_cast<uintptr_t>(id)); }

XrResult get(XrInstance, const char* name, PFN_xrVoidFunction* out) {
    std::string_view command(name);
#define ENTRY(proc, ...) if (command == #proc) { PFN_##proc fn = [] __VA_ARGS__; *out = reinterpret_cast<PFN_xrVoidFunction>(fn); return XR_SUCCESS; }
    ENTRY(xrEnumerateInstanceExtensionProperties, (auto, auto capacity, auto count, auto properties) {
        *count = runtime.hands ? 3 : 1;
        if (capacity) {
            std::strcpy(properties[0].extensionName, Graphics::extension());
            if (runtime.hands) {
                std::strcpy(properties[1].extensionName, XR_EXT_HAND_TRACKING_EXTENSION_NAME);
                std::strcpy(properties[2].extensionName, XR_FB_PASSTHROUGH_EXTENSION_NAME);
            }
        }
        return XR_SUCCESS;
    })
    ENTRY(xrCreateInstance, (auto info, auto instance) {
        assert(info->enabledExtensionCount == (runtime.hands ? 3u : 1u));
        *instance = handle<XrInstance>();
        return XR_SUCCESS;
    })
    ENTRY(xrDestroyInstance, (auto) { runtime.destroyed += 'I'; return XR_SUCCESS; })
    ENTRY(xrGetSystem, (auto, auto, auto system) {
        if (runtime.stop) return XR_ERROR_FORM_FACTOR_UNAVAILABLE;
        *system = 1;
        return XR_SUCCESS;
    })
    ENTRY(xrGetSystemProperties, (auto, auto, auto properties) {
        if (!properties->next) {
            assert(runtime.panels);
            properties->graphicsProperties = {2048, 2048, runtime.layerLimit ? 3u : 4u};
            return XR_SUCCESS;
        }
        auto hands = static_cast<XrSystemHandTrackingPropertiesEXT*>(properties->next);
        assert(hands->type == XR_TYPE_SYSTEM_HAND_TRACKING_PROPERTIES_EXT);
        hands->supportsHandTracking = true;
        auto bg = static_cast<XrSystemPassthroughPropertiesFB*>(hands->next);
        assert(bg->type == XR_TYPE_SYSTEM_PASSTHROUGH_PROPERTIES_FB);
        bg->supportsPassthrough = !runtime.missingFeature;
        return XR_SUCCESS;
    })
    ENTRY(xrCreateSession, (auto, auto, auto session) { *session = handle<XrSession>(); return XR_SUCCESS; })
    ENTRY(xrDestroySession, (auto) { runtime.destroyed += 'S'; return XR_SUCCESS; })
    ENTRY(xrCreateReferenceSpace, (auto, auto info, auto space) {
        if (info->referenceSpaceType == XR_REFERENCE_SPACE_TYPE_STAGE) return XR_ERROR_REFERENCE_SPACE_UNSUPPORTED;
        assert(info->referenceSpaceType == XR_REFERENCE_SPACE_TYPE_LOCAL && info->poseInReferenceSpace.position.y < 0);
        *space = handle<XrSpace>();
        return XR_SUCCESS;
    })
    ENTRY(xrEnumerateViewConfigurationViews, (auto, auto, auto, auto, auto count, auto views) {
        *count = 2;
        for (int i = 0; i < 2; ++i) {
            views[i].recommendedImageRectWidth = 800 + i;
            views[i].recommendedImageRectHeight = 600;
        }
        return XR_SUCCESS;
    })
    ENTRY(xrEnumerateSwapchainFormats, (auto, auto capacity, auto count, auto formats) {
        *count = 1;
        if (capacity) formats[0] = 42;
        return XR_SUCCESS;
    })
    ENTRY(xrCreateSwapchain, (auto, auto info, auto chain) {
        assert(info->format == 42 && info->sampleCount == 1);
        if (info->createFlags) {
            assert(runtime.panels && info->createFlags == XR_SWAPCHAIN_CREATE_STATIC_IMAGE_BIT);
            assert(info->usageFlags == XR_SWAPCHAIN_USAGE_COLOR_ATTACHMENT_BIT && info->height == 1);
            if (runtime.failStatic && runtime.chains == 3) return XR_ERROR_FEATURE_UNSUPPORTED;
        }
        *chain = handle<XrSwapchain>(++runtime.chains);
        return XR_SUCCESS;
    })
    ENTRY(xrDestroySwapchain, (auto chain) {
        assert(runtime.failStatic && chain == handle<XrSwapchain>(3));
        ++runtime.discarded;
        return XR_SUCCESS;
    })
    ENTRY(xrEnumerateSwapchainImages, (auto chain, auto capacity, auto count, auto images) {
        *count = 1;
        if (capacity) {
            assert(images->type == SWAPCHAIN_IMAGE_TYPE);
            reinterpret_cast<SwapchainImage*>(images)->image = 9 + reinterpret_cast<uintptr_t>(chain);
        }
        return XR_SUCCESS;
    })
    ENTRY(xrStringToPath, (auto, auto, auto path) { *path = ++runtime.paths; return XR_SUCCESS; })
    ENTRY(xrCreateActionSet, (auto, auto, auto set) { *set = handle<XrActionSet>(); return XR_SUCCESS; })
    ENTRY(xrCreateAction, (auto, auto, auto action) { *action = handle<XrAction>(); return XR_SUCCESS; })
    ENTRY(xrSuggestInteractionProfileBindings, (auto, auto info) {
        assert(info->countSuggestedBindings == 4);
        return XR_SUCCESS;
    })
    ENTRY(xrCreateActionSpace, (auto, auto, auto space) { *space = handle<XrSpace>(); return XR_SUCCESS; })
    ENTRY(xrAttachSessionActionSets, (auto, auto) { return XR_SUCCESS; })
    ENTRY(xrSyncActions, (auto, auto) { return XR_SUCCESS; })
    ENTRY(xrGetActionStateBoolean, (auto, auto info, auto button) {
        button->isActive = !runtime.hands && info->subactionPath == 1;
        button->currentState = true;
        button->changedSinceLastSync = runtime.frames == 2;
        return XR_SUCCESS;
    })
    ENTRY(xrLocateSpace, (auto, auto, auto time, auto location) {
        assert(time == 100 + runtime.frames);
        location->locationFlags = XR_SPACE_LOCATION_POSITION_VALID_BIT | XR_SPACE_LOCATION_ORIENTATION_VALID_BIT;
        location->pose.orientation.w = 1;
        return XR_SUCCESS;
    })
    ENTRY(xrCreateHandTrackerEXT, (auto, auto info, auto tracker) {
        *tracker = handle<XrHandTrackerEXT>(info->hand);
        return XR_SUCCESS;
    })
    ENTRY(xrLocateHandJointsEXT, (auto tracker, auto, auto out) {
        out->isActive = tracker == handle<XrHandTrackerEXT>(XR_HAND_RIGHT_EXT);
        for (unsigned i = 0; i < out->jointCount; ++i) out->jointLocations[i].locationFlags = XR_SPACE_LOCATION_POSITION_VALID_BIT;
        out->jointLocations[XR_HAND_JOINT_INDEX_PROXIMAL_EXT].pose.position.z = -0.1f;
        return XR_SUCCESS;
    })
    ENTRY(xrCreatePassthroughFB, (auto, auto, auto background) { *background = handle<XrPassthroughFB>(); return XR_SUCCESS; })
    ENTRY(xrCreatePassthroughLayerFB, (auto, auto, auto layer) { *layer = handle<XrPassthroughLayerFB>(); return XR_SUCCESS; })
    ENTRY(xrPollEvent, (auto, auto event) {
        const XrSessionState states[] = {
            XR_SESSION_STATE_READY, XR_SESSION_STATE_FOCUSED, XR_SESSION_STATE_UNKNOWN, XR_SESSION_STATE_UNKNOWN,
            XR_SESSION_STATE_UNKNOWN, XR_SESSION_STATE_STOPPING, XR_SESSION_STATE_READY, XR_SESSION_STATE_FOCUSED,
            XR_SESSION_STATE_UNKNOWN, XR_SESSION_STATE_STOPPING, XR_SESSION_STATE_EXITING,
        };
        assert(runtime.event < 11);
        auto state = states[runtime.event++];
        if (state == XR_SESSION_STATE_UNKNOWN) return XR_EVENT_UNAVAILABLE;
        XrEventDataSessionStateChanged change{XR_TYPE_EVENT_DATA_SESSION_STATE_CHANGED};
        change.state = state;
        change.session = handle<XrSession>();
        std::memcpy(event, &change, sizeof(change));
        return XR_SUCCESS;
    })
    ENTRY(xrBeginSession, (auto, auto) { ++runtime.begun; return XR_SUCCESS; })
    ENTRY(xrEndSession, (auto) { ++runtime.ended; return XR_SUCCESS; })
    ENTRY(xrWaitFrame, (auto, auto, auto frame) {
        frame->shouldRender = runtime.frames != 0;
        frame->predictedDisplayTime = 100 + runtime.frames;
        return XR_SUCCESS;
    })
    ENTRY(xrBeginFrame, (auto, auto) { return XR_SUCCESS; })
    ENTRY(xrLocateViews, (auto, auto info, auto state, auto, auto count, auto views) {
        assert(info->displayTime == 100 + runtime.frames);
        *count = 2;
        if (runtime.frames != 1) state->viewStateFlags = XR_VIEW_STATE_POSITION_VALID_BIT | XR_VIEW_STATE_ORIENTATION_VALID_BIT;
        views[0].pose.position.x = -0.03f;
        views[1].pose.position.x = 0.03f;
        return XR_SUCCESS;
    })
    ENTRY(xrAcquireSwapchainImage, (auto, auto, auto index) { *index = 0; return XR_SUCCESS; })
    ENTRY(xrWaitSwapchainImage, (auto, auto) { return runtime.fail ? XR_ERROR_RUNTIME_FAILURE : XR_SUCCESS; })
    ENTRY(xrReleaseSwapchainImage, (auto chain, auto) {
        if (reinterpret_cast<uintptr_t>(chain) >= 3) ++runtime.panelReleases;
        else ++runtime.releases;
        return XR_SUCCESS;
    })
    ENTRY(xrEndFrame, (auto, auto frame) {
        assert(frame->displayTime == 100 + runtime.frames);
        if (runtime.frames < 2) assert(frame->layerCount == 0);
        else {
            assert(runtime.releases == runtime.draws && runtime.draws == (runtime.frames - 1) * 2);
            const auto projection = runtime.hands ? 1u : 0u;
            assert(frame->layerCount == projection + 1 + (runtime.quads() ? 2 : 0));
            if (runtime.hands) assert(frame->layers[0]->type == XR_TYPE_COMPOSITION_LAYER_PASSTHROUGH_FB);
            auto layer = reinterpret_cast<const XrCompositionLayerProjection*>(frame->layers[projection]);
            assert(layer->viewCount == 2 && layer->views[0].pose.position.x < layer->views[1].pose.position.x);
            assert(bool(layer->layerFlags & XR_COMPOSITION_LAYER_BLEND_TEXTURE_SOURCE_ALPHA_BIT) == runtime.hands);
            for (auto i = projection + 1; i < frame->layerCount; ++i) {
                auto quad = reinterpret_cast<const XrCompositionLayerQuad*>(frame->layers[i]);
                assert(quad->type == XR_TYPE_COMPOSITION_LAYER_QUAD && quad->size.width == 0.5f);
                assert(quad->pose.position.x == i - projection - 1);
            }
        }
        ++runtime.frames;
        return XR_SUCCESS;
    })
#undef ENTRY
    return XR_ERROR_FUNCTION_UNSUPPORTED;
}
} // namespace

namespace crossbind::xr {
Loader::Loader(const std::string&) : get(::get) {}
Loader::~Loader() { runtime.destroyed += 'L'; }
struct Graphics::State {};
Graphics::Graphics(XrInstance, XrSystemId, PFN_xrGetInstanceProcAddr) {}
Graphics::~Graphics() { runtime.destroyed += 'G'; }
const void* Graphics::binding() const { return nullptr; }
int64_t Graphics::format(const std::vector<int64_t>& values) const { return values.at(0); }
void Graphics::bind(uint32_t image, uint32_t width, uint32_t height) {
    if (image >= 12) {
        assert(image == 12u + runtime.panelBinds && width == 1u + runtime.panelBinds && height == 1);
        ++runtime.panelBinds;
        return;
    }
    assert(image == 10u + runtime.binds % 2 && width == 800u + runtime.binds % 2 && height == 600);
    ++runtime.binds;
}
void Graphics::unbind() {}
Draw::Draw() = default;
Draw::~Draw() = default;
void Draw::setPanels(const std::vector<Panel>& panels) { runtime.fallback = panels.size(); }
void Draw::panel(size_t index) {
    assert(index == static_cast<size_t>(runtime.panelWrites));
    ++runtime.panelWrites;
}
void Draw::draw(const std::shared_ptr<const Scene>& scene, const XrView& eye, bool passthrough) {
    assert(runtime.fallback == (runtime.panels && !runtime.quads() ? 2u : 0u));
    assert(scene && aims_ == 1 && passthrough == runtime.hands);
    assert((runtime.draws % 2 == 0) == (eye.pose.position.x < 0));
    ++runtime.draws;
}
std::string pick(const Scene&, const XrPosef& ray) {
    assert(ray.orientation.w == 1);
    return "cube";
}
} // namespace crossbind::xr

int main() {
    assert(hasHeadset({}) && runtime.destroyed == "IL");
    runtime = {};
    runtime.stop = true;
    assert(!hasHeadset({}) && runtime.destroyed == "IL");
    runtime = {};
    runtime.hands = runtime.missingFeature = true;
    assert(!hasHeadset({true, true}) && runtime.destroyed == "IL");
    Callbacks callbacks{
        [] { return runtime.stop; },
        [] { return std::make_shared<const Scene>(); },
        [](bool layers) { assert(!runtime.started && layers == runtime.quads()); runtime.started = true; },
        [](std::string id) { assert(id == "cube"); ++runtime.selected; },
        [](double time) { assert(time == (100 + runtime.frames) / 1e6); ++runtime.ticks; },
    };
    for (bool hands : {false, true}) {
        runtime = {};
        runtime.hands = hands;
        runSession({hands, hands}, callbacks);
        assert(runtime.started && runtime.selected == 1 && runtime.frames == 4);
        assert(runtime.ticks == 3); // the first frame is not shown
        assert(runtime.begun == 2 && runtime.ended == 2 && runtime.destroyed == "SGIL");
    }
    for (int mode = 0; mode < 3; ++mode) {
        runtime = {};
        runtime.panels = runtime.hands = true;
        runtime.layerLimit = mode == 1;
        runtime.failStatic = mode == 2;
        Options options{true, true};
        for (int i = 0; i < 2; ++i) {
            auto& panel = options.panels.emplace_back();
            panel.width = 1 + i;
            panel.height = 1;
            panel.pose.position.x = i;
            panel.size.width = 0.5f;
        }
        runSession(options, callbacks);
        const auto writes = runtime.quads() ? 2 : 0;
        assert(runtime.panelWrites == writes && runtime.panelBinds == writes && runtime.panelReleases == writes);
        assert(runtime.discarded == (mode == 2));
    }
    runtime = {};
    runtime.stop = true;
    runSession({}, callbacks);
    assert(!runtime.started && runtime.destroyed.empty());
    runtime = {};
    try {
        runSession({true, false}, callbacks);
        assert(false);
    } catch (const std::exception& error) {
        assert(std::string_view(error.what()).find("XR_EXT_hand_tracking") != std::string_view::npos);
        assert(runtime.destroyed == "L");
    }
    runtime = {};
    runtime.fail = true;
    try {
        runSession({}, callbacks);
        assert(false);
    } catch (const std::exception& error) {
        assert(std::string_view(error.what()).find("xrWaitSwapchainImage") != std::string_view::npos);
        assert(runtime.destroyed == "SGIL");
    }
}
