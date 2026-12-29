#include "graphics.hpp"
#include "draw.hpp"
#include "session.hpp"

#include <algorithm>
#include <array>
#include <chrono>
#include <cmath>
#include <cstring>
#include <stdexcept>
#include <thread>
#include <vector>

namespace crossbind::xr {
namespace {
constexpr XrPosef identity{{0, 0, 0, 1}, {0, 0, 0}};
constexpr auto stereo = XR_VIEW_CONFIGURATION_TYPE_PRIMARY_STEREO;

XrResult check(XrResult result, const char* name) {
    if (XR_FAILED(result)) throw std::runtime_error(std::string(name) + " failed (OpenXR " + std::to_string(result) + ")");
    return result;
}

template<typename Fn>
Fn resolve(PFN_xrGetInstanceProcAddr get, XrInstance instance, const char* name) {
    PFN_xrVoidFunction function = nullptr;
    check(get(instance, name, &function), name);
    if (!function) throw std::runtime_error(std::string("OpenXR runtime has no ") + name);
    return reinterpret_cast<Fn>(function);
}

// Both handles own their children. In particular, xrDestroySession may run in any
// state, including during failed setup, loss of the headset or Activity destruction.
template<typename T, typename Destroy>
struct Owner {
    T value{};
    Destroy destroy;
    explicit Owner(Destroy destroy) : destroy(destroy) {}
    Owner(const Owner&) = delete;
    ~Owner() { if (value) destroy(value); }
};

struct Features {
    bool floor = false;
    bool pico = false;
    bool handAim = false;
};

XrInstance createInstance(PFN_xrGetInstanceProcAddr get, const Options& options, Features& features) {
#ifdef __ANDROID__
    if (!options.vm || !options.activity) throw std::runtime_error("OpenXR needs a foreground Android activity");
    XrLoaderInitInfoAndroidKHR init{XR_TYPE_LOADER_INIT_INFO_ANDROID_KHR};
    init.applicationVM = options.vm;
    init.applicationContext = options.activity;
    auto initialize = resolve<PFN_xrInitializeLoaderKHR>(get, XR_NULL_HANDLE, "xrInitializeLoaderKHR");
    check(initialize(reinterpret_cast<const XrLoaderInitInfoBaseHeaderKHR*>(&init)), "xrInitializeLoaderKHR");
#endif
    auto enumerate = resolve<PFN_xrEnumerateInstanceExtensionProperties>(get, XR_NULL_HANDLE, "xrEnumerateInstanceExtensionProperties");
    uint32_t count = 0;
    check(enumerate(nullptr, 0, &count, nullptr), "xrEnumerateInstanceExtensionProperties");
    std::vector<XrExtensionProperties> extensions(count, {XR_TYPE_EXTENSION_PROPERTIES});
    check(enumerate(nullptr, count, &count, extensions.data()), "xrEnumerateInstanceExtensionProperties");
    std::vector<const char*> enabled;
    auto enable = [&](const char* name, bool required) {
        for (const auto& property : extensions) {
            if (std::strcmp(name, property.extensionName) == 0) {
                enabled.push_back(name);
                return true;
            }
        }
        if (required) throw std::runtime_error(std::string("This OpenXR runtime does not support ") + name);
        return false;
    };
    enable(Graphics::extension(), true);
    if (options.handTracking) {
        enable(XR_EXT_HAND_TRACKING_EXTENSION_NAME, true);
        features.handAim = enable(XR_FB_HAND_TRACKING_AIM_EXTENSION_NAME, false);
    }
    if (options.passthrough) enable(XR_FB_PASSTHROUGH_EXTENSION_NAME, true);
    features.floor = enable(XR_EXT_LOCAL_FLOOR_EXTENSION_NAME, false);
    features.pico = enable(XR_BD_CONTROLLER_INTERACTION_EXTENSION_NAME, false);

    XrInstanceCreateInfo info{XR_TYPE_INSTANCE_CREATE_INFO};
#ifdef __ANDROID__
    enable(XR_KHR_ANDROID_CREATE_INSTANCE_EXTENSION_NAME, true);
    XrInstanceCreateInfoAndroidKHR activity{XR_TYPE_INSTANCE_CREATE_INFO_ANDROID_KHR};
    activity.applicationVM = options.vm;
    activity.applicationActivity = options.activity;
    info.next = &activity;
#endif
    std::strcpy(info.applicationInfo.applicationName, "crossbind");
    std::strcpy(info.applicationInfo.engineName, "crossbind");
    info.applicationInfo.apiVersion = XR_MAKE_VERSION(1, 0, 0);
    info.enabledExtensionCount = static_cast<uint32_t>(enabled.size());
    info.enabledExtensionNames = enabled.data();
    XrInstance instance{};
    auto create = resolve<PFN_xrCreateInstance>(get, XR_NULL_HANDLE, "xrCreateInstance");
    check(create(&info, &instance), "xrCreateInstance");
    return instance;
}

// Probing and starting use the same loader, platform options and required extensions.
struct Headset {
    Loader loader;
    Features features;
    Owner<XrInstance, PFN_xrDestroyInstance> instance{nullptr};
    XrSystemId system{};

    explicit Headset(const Options& options) : loader(options.files) {
        auto xr = createInstance(loader.get, options, features);
        instance.destroy = resolve<PFN_xrDestroyInstance>(loader.get, xr, "xrDestroyInstance");
        instance.value = xr;
    }

    XrResult find(const Options& options) {
        XrSystemGetInfo hmd{XR_TYPE_SYSTEM_GET_INFO};
        hmd.formFactor = XR_FORM_FACTOR_HEAD_MOUNTED_DISPLAY;
        auto getSystem = resolve<PFN_xrGetSystem>(loader.get, instance.value, "xrGetSystem");
        auto result = getSystem(instance.value, &hmd, &system);
        if (result != XR_SUCCESS || (!options.handTracking && !options.passthrough)) return result;

        // An extension may be present even when the connected headset lacks the feature.
        XrSystemProperties properties{XR_TYPE_SYSTEM_PROPERTIES};
        XrSystemPassthroughPropertiesFB background{XR_TYPE_SYSTEM_PASSTHROUGH_PROPERTIES_FB};
        XrSystemHandTrackingPropertiesEXT hands{XR_TYPE_SYSTEM_HAND_TRACKING_PROPERTIES_EXT};
        if (options.passthrough) properties.next = &background;
        if (options.handTracking) {
            hands.next = properties.next;
            properties.next = &hands;
        }
        auto query = resolve<PFN_xrGetSystemProperties>(loader.get, instance.value, "xrGetSystemProperties");
        check(query(instance.value, system, &properties), "xrGetSystemProperties");
        if ((options.handTracking && !hands.supportsHandTracking) ||
            (options.passthrough && !background.supportsPassthrough)) return XR_ERROR_FEATURE_UNSUPPORTED;
        return XR_SUCCESS;
    }
};

struct Eye {
    XrSwapchain chain{};
    uint32_t width = 0, height = 0;
    std::vector<SwapchainImage> images;
};

struct Hand {
    XrPath path{};
    XrSpace aim{};
    XrHandTrackerEXT tracker{};
    bool pinched = false;
};

// Resolve once per session. Extension commands are only required when requested.
struct Api {
    PFN_xrGetInstanceProcAddr get;
    XrInstance instance;
#define XR_ENTRY(name) PFN_##name name = resolve<PFN_##name>(get, instance, #name)
    XR_ENTRY(xrCreateSession);
    XR_ENTRY(xrDestroySession);
    XR_ENTRY(xrEnumerateViewConfigurationViews);
    XR_ENTRY(xrEnumerateSwapchainFormats);
    XR_ENTRY(xrCreateSwapchain);
    XR_ENTRY(xrDestroySwapchain);
    XR_ENTRY(xrEnumerateSwapchainImages);
    XR_ENTRY(xrCreateReferenceSpace);
    XR_ENTRY(xrStringToPath);
    XR_ENTRY(xrCreateActionSet);
    XR_ENTRY(xrCreateAction);
    XR_ENTRY(xrSuggestInteractionProfileBindings);
    XR_ENTRY(xrCreateActionSpace);
    XR_ENTRY(xrAttachSessionActionSets);
    XR_ENTRY(xrSyncActions);
    XR_ENTRY(xrGetActionStateBoolean);
    XR_ENTRY(xrLocateSpace);
    XR_ENTRY(xrPollEvent);
    XR_ENTRY(xrBeginSession);
    XR_ENTRY(xrEndSession);
    XR_ENTRY(xrWaitFrame);
    XR_ENTRY(xrBeginFrame);
    XR_ENTRY(xrEndFrame);
    XR_ENTRY(xrLocateViews);
    XR_ENTRY(xrAcquireSwapchainImage);
    XR_ENTRY(xrWaitSwapchainImage);
    XR_ENTRY(xrReleaseSwapchainImage);
#undef XR_ENTRY
};

struct Session {
    const Api& api;
    Graphics& graphics;
    const Callbacks& callbacks;
    Owner<XrSession, PFN_xrDestroySession> handle{api.xrDestroySession};
    Draw renderer;
    XrSpace space{};
    XrActionSet actions{};
    XrAction select{};
    std::array<Hand, 2> hands{};
    PFN_xrLocateHandJointsEXT locateJoints{};
    bool handAim = false;
    XrPassthroughLayerFB passthrough{};
    std::array<Eye, 2> eyes{};
    std::array<XrCompositionLayerQuad, maxPanels> quads{};
    size_t quadCount = 0;
    int64_t colorFormat = 0;
    XrSessionState state = XR_SESSION_STATE_UNKNOWN;
    bool running = false;
    bool notified = false;

    void createSpace(const Features& features) {
        XrReferenceSpaceCreateInfo info{XR_TYPE_REFERENCE_SPACE_CREATE_INFO};
        info.poseInReferenceSpace = identity;
        for (auto type : {XR_REFERENCE_SPACE_TYPE_LOCAL_FLOOR_EXT, XR_REFERENCE_SPACE_TYPE_STAGE, XR_REFERENCE_SPACE_TYPE_LOCAL}) {
            if (type == XR_REFERENCE_SPACE_TYPE_LOCAL_FLOOR_EXT && !features.floor) continue;
            info.referenceSpaceType = type;
            // LOCAL has its origin at eye level. Keep scenes in floor coordinates even without room setup.
            if (type == XR_REFERENCE_SPACE_TYPE_LOCAL) info.poseInReferenceSpace.position.y = -1.6f;
            auto result = api.xrCreateReferenceSpace(handle.value, &info, &space);
            if (result == XR_ERROR_REFERENCE_SPACE_UNSUPPORTED) continue;
            check(result, "xrCreateReferenceSpace");
            return;
        }
        throw std::runtime_error("This headset has no usable OpenXR reference space");
    }

    void createEyes(XrSystemId system) {
        uint32_t count = 0;
        std::array<XrViewConfigurationView, 2> views{};
        for (auto& view : views) view.type = XR_TYPE_VIEW_CONFIGURATION_VIEW;
        check(api.xrEnumerateViewConfigurationViews(api.instance, system, stereo, 2, &count, views.data()), "xrEnumerateViewConfigurationViews");
        if (count != 2) throw std::runtime_error("OpenXR requires a stereo headset");
        check(api.xrEnumerateSwapchainFormats(handle.value, 0, &count, nullptr), "xrEnumerateSwapchainFormats");
        std::vector<int64_t> formats(count);
        check(api.xrEnumerateSwapchainFormats(handle.value, count, &count, formats.data()), "xrEnumerateSwapchainFormats");
        XrSwapchainCreateInfo info{XR_TYPE_SWAPCHAIN_CREATE_INFO};
        info.usageFlags = XR_SWAPCHAIN_USAGE_COLOR_ATTACHMENT_BIT;
        info.format = colorFormat = graphics.format(formats);
        info.sampleCount = info.faceCount = info.arraySize = info.mipCount = 1;
        for (size_t i = 0; i < eyes.size(); ++i) {
            auto& eye = eyes[i];
            info.width = eye.width = views[i].recommendedImageRectWidth;
            info.height = eye.height = views[i].recommendedImageRectHeight;
            check(api.xrCreateSwapchain(handle.value, &info, &eye.chain), "xrCreateSwapchain");
            check(api.xrEnumerateSwapchainImages(eye.chain, 0, &count, nullptr), "xrEnumerateSwapchainImages");
            eye.images.resize(count);
            for (auto& image : eye.images) image.type = SWAPCHAIN_IMAGE_TYPE;
            auto* images = reinterpret_cast<XrSwapchainImageBaseHeader*>(eye.images.data());
            check(api.xrEnumerateSwapchainImages(eye.chain, count, &count, images), "xrEnumerateSwapchainImages");
        }
    }

    void createPanels(XrSystemId system, const std::vector<Panel>& panels) {
        if (panels.empty()) return;
        if (panels.size() > quads.size()) throw std::runtime_error("Too many OpenXR panels");
        renderer.setPanels(panels);
        XrSystemProperties properties{XR_TYPE_SYSTEM_PROPERTIES};
        auto query = resolve<PFN_xrGetSystemProperties>(api.get, api.instance, "xrGetSystemProperties");
        check(query(api.instance, system, &properties), "xrGetSystemProperties");
        const auto& limits = properties.graphicsProperties;
        if (panels.size() + (passthrough ? 2 : 1) > limits.maxLayerCount) return;
        for (const auto& panel : panels) {
            if (panel.width > limits.maxSwapchainImageWidth || panel.height > limits.maxSwapchainImageHeight) return;
        }
        // The projection fallback is all-or-nothing, preserving UI stacking order.
        for (size_t i = 0; i < panels.size(); ++i) {
            const auto& panel = panels[i];
            auto& quad = quads[i];
            quad.type = XR_TYPE_COMPOSITION_LAYER_QUAD;
            quad.space = space;
            quad.layerFlags = XR_COMPOSITION_LAYER_BLEND_TEXTURE_SOURCE_ALPHA_BIT;
            quad.eyeVisibility = XR_EYE_VISIBILITY_BOTH;
            quad.pose = panel.pose;
            quad.size = panel.size;
            quad.subImage.imageRect.extent = {int32_t(panel.width), int32_t(panel.height)};
            XrSwapchainCreateInfo info{XR_TYPE_SWAPCHAIN_CREATE_INFO};
            info.createFlags = XR_SWAPCHAIN_CREATE_STATIC_IMAGE_BIT;
            info.usageFlags = XR_SWAPCHAIN_USAGE_COLOR_ATTACHMENT_BIT;
            info.format = colorFormat;
            info.sampleCount = info.faceCount = info.arraySize = info.mipCount = 1;
            info.width = panel.width;
            info.height = panel.height;
            if (XR_FAILED(api.xrCreateSwapchain(handle.value, &info, &quad.subImage.swapchain))) {
                for (size_t j = 0; j < i; ++j) api.xrDestroySwapchain(quads[j].subImage.swapchain);
                return;
            }
        }
        for (size_t i = 0; i < panels.size(); ++i) {
            XrSwapchain chain = quads[i].subImage.swapchain;
            SwapchainImage image{SWAPCHAIN_IMAGE_TYPE};
            uint32_t count = 0;
            check(api.xrEnumerateSwapchainImages(chain, 1, &count,
                reinterpret_cast<XrSwapchainImageBaseHeader*>(&image)), "xrEnumerateSwapchainImages");
            XrSwapchainImageAcquireInfo acquire{XR_TYPE_SWAPCHAIN_IMAGE_ACQUIRE_INFO};
            uint32_t index = 0;
            check(api.xrAcquireSwapchainImage(chain, &acquire, &index), "xrAcquireSwapchainImage");
            XrSwapchainImageWaitInfo wait{XR_TYPE_SWAPCHAIN_IMAGE_WAIT_INFO};
            wait.timeout = XR_INFINITE_DURATION;
            check(api.xrWaitSwapchainImage(chain, &wait), "xrWaitSwapchainImage");
            graphics.bind(image.image, panels[i].width, panels[i].height);
            renderer.panel(i);
            graphics.unbind();
            XrSwapchainImageReleaseInfo release{XR_TYPE_SWAPCHAIN_IMAGE_RELEASE_INFO};
            check(api.xrReleaseSwapchainImage(chain, &release), "xrReleaseSwapchainImage");
        }
        quadCount = panels.size();
        renderer.setPanels({});
    }

    XrPath path(const std::string& text) {
        XrPath result{};
        check(api.xrStringToPath(api.instance, text.c_str(), &result), "xrStringToPath");
        return result;
    }

    void createActions(const Features& features) {
        XrActionSetCreateInfo set{XR_TYPE_ACTION_SET_CREATE_INFO};
        std::strcpy(set.actionSetName, "scene");
        std::strcpy(set.localizedActionSetName, "Scene");
        check(api.xrCreateActionSet(api.instance, &set, &actions), "xrCreateActionSet");

        const std::string user[] = {"/user/hand/left", "/user/hand/right"};
        XrPath paths[] = {path(user[0]), path(user[1])};
        XrActionCreateInfo action{XR_TYPE_ACTION_CREATE_INFO};
        action.countSubactionPaths = 2;
        action.subactionPaths = paths;
        action.actionType = XR_ACTION_TYPE_BOOLEAN_INPUT;
        std::strcpy(action.actionName, "select");
        std::strcpy(action.localizedActionName, "Select");
        check(api.xrCreateAction(actions, &action, &select), "xrCreateAction");
        XrAction aim{};
        action.actionType = XR_ACTION_TYPE_POSE_INPUT;
        std::strcpy(action.actionName, "aim");
        std::strcpy(action.localizedActionName, "Aim");
        check(api.xrCreateAction(actions, &action, &aim), "xrCreateAction");

        auto suggest = [&](const char* profile, const char* trigger) {
            XrActionSuggestedBinding bindings[] = {
                {aim, path(user[0] + "/input/aim/pose")}, {select, path(user[0] + trigger)},
                {aim, path(user[1] + "/input/aim/pose")}, {select, path(user[1] + trigger)},
            };
            XrInteractionProfileSuggestedBinding info{XR_TYPE_INTERACTION_PROFILE_SUGGESTED_BINDING};
            info.interactionProfile = path(std::string("/interaction_profiles/") + profile);
            info.countSuggestedBindings = 4;
            info.suggestedBindings = bindings;
            auto result = api.xrSuggestInteractionProfileBindings(api.instance, &info);
            if (result != XR_ERROR_PATH_UNSUPPORTED) check(result, "xrSuggestInteractionProfileBindings");
        };
        suggest("khr/simple_controller", "/input/select/click");
        suggest("oculus/touch_controller", "/input/trigger/value");
        suggest("valve/index_controller", "/input/trigger/click");
        suggest("htc/vive_controller", "/input/trigger/click");
        suggest("microsoft/motion_controller", "/input/trigger/value");
        if (features.pico) {
            suggest("bytedance/pico_neo3_controller", "/input/trigger/click");
            suggest("bytedance/pico4_controller", "/input/trigger/click");
        }

        for (size_t i = 0; i < hands.size(); ++i) {
            XrActionSpaceCreateInfo info{XR_TYPE_ACTION_SPACE_CREATE_INFO};
            info.action = aim;
            info.subactionPath = hands[i].path = paths[i];
            info.poseInActionSpace = identity;
            check(api.xrCreateActionSpace(handle.value, &info, &hands[i].aim), "xrCreateActionSpace");
        }
        XrSessionActionSetsAttachInfo attach{XR_TYPE_SESSION_ACTION_SETS_ATTACH_INFO};
        attach.countActionSets = 1;
        attach.actionSets = &actions;
        check(api.xrAttachSessionActionSets(handle.value, &attach), "xrAttachSessionActionSets");
    }

    void createHands(const Features& features) {
        auto create = resolve<PFN_xrCreateHandTrackerEXT>(api.get, api.instance, "xrCreateHandTrackerEXT");
        locateJoints = resolve<PFN_xrLocateHandJointsEXT>(api.get, api.instance, "xrLocateHandJointsEXT");
        handAim = features.handAim;
        XrHandTrackerCreateInfoEXT info{XR_TYPE_HAND_TRACKER_CREATE_INFO_EXT};
        info.handJointSet = XR_HAND_JOINT_SET_DEFAULT_EXT;
        for (size_t i = 0; i < hands.size(); ++i) {
            info.hand = i == 0 ? XR_HAND_LEFT_EXT : XR_HAND_RIGHT_EXT;
            check(create(handle.value, &info, &hands[i].tracker), "xrCreateHandTrackerEXT");
        }
    }

    void createPassthrough() {
        auto create = resolve<PFN_xrCreatePassthroughFB>(api.get, api.instance, "xrCreatePassthroughFB");
        auto layer = resolve<PFN_xrCreatePassthroughLayerFB>(api.get, api.instance, "xrCreatePassthroughLayerFB");
        XrPassthroughCreateInfoFB info{XR_TYPE_PASSTHROUGH_CREATE_INFO_FB};
        info.flags = XR_PASSTHROUGH_IS_RUNNING_AT_CREATION_BIT_FB;
        XrPassthroughLayerCreateInfoFB overlay{XR_TYPE_PASSTHROUGH_LAYER_CREATE_INFO_FB};
        check(create(handle.value, &info, &overlay.passthrough), "xrCreatePassthroughFB");
        overlay.flags = XR_PASSTHROUGH_IS_RUNNING_AT_CREATION_BIT_FB;
        overlay.purpose = XR_PASSTHROUGH_LAYER_PURPOSE_RECONSTRUCTION_FB;
        check(layer(handle.value, &overlay, &passthrough), "xrCreatePassthroughLayerFB");
    }

    void hit(const Scene& scene, const XrPosef& pose) {
        auto id = pick(scene, pose);
        if (!id.empty()) callbacks.select(id);
    }

    void pinch(Hand& hand, XrTime time, const Scene& scene) {
        XrHandJointsLocateInfoEXT info{XR_TYPE_HAND_JOINTS_LOCATE_INFO_EXT};
        info.baseSpace = space;
        info.time = time;
        XrHandTrackingAimStateFB aim{XR_TYPE_HAND_TRACKING_AIM_STATE_FB};
        XrHandJointLocationEXT joints[XR_HAND_JOINT_COUNT_EXT]{};
        XrHandJointLocationsEXT locations{XR_TYPE_HAND_JOINT_LOCATIONS_EXT};
        if (handAim) locations.next = &aim;
        locations.jointLocations = joints;
        locations.jointCount = XR_HAND_JOINT_COUNT_EXT;
        check(locateJoints(hand.tracker, &info, &locations), "xrLocateHandJointsEXT");
        if (!locations.isActive) {
            hand.pinched = false;
            return;
        }
        if (handAim) {
            if (!(aim.status & XR_HAND_TRACKING_AIM_VALID_BIT_FB) || (aim.status & XR_HAND_TRACKING_AIM_SYSTEM_GESTURE_BIT_FB)) return;
            renderer.aim(aim.aimPose);
            bool active = aim.status & XR_HAND_TRACKING_AIM_INDEX_PINCHING_BIT_FB;
            if (active && !hand.pinched) hit(scene, aim.aimPose);
            hand.pinched = active;
            return;
        }

        // Without a vendor aim pose, use the wrist-to-knuckle ray. Two pinch
        // thresholds prevent a stream of selects while the fingers touch.
        const auto& thumb = joints[XR_HAND_JOINT_THUMB_TIP_EXT];
        const auto& index = joints[XR_HAND_JOINT_INDEX_TIP_EXT];
        const auto& wrist = joints[XR_HAND_JOINT_WRIST_EXT];
        const auto& knuckle = joints[XR_HAND_JOINT_INDEX_PROXIMAL_EXT];
        auto valid = thumb.locationFlags & index.locationFlags & wrist.locationFlags & knuckle.locationFlags;
        if (!(valid & XR_SPACE_LOCATION_POSITION_VALID_BIT)) return;
        const auto& a = thumb.pose.position;
        const auto& b = index.pose.position;
        float gap = std::hypot(a.x - b.x, a.y - b.y, a.z - b.z);
        const auto& from = wrist.pose.position;
        const auto& to = knuckle.pose.position;
        float x = to.x - from.x, y = to.y - from.y, z = to.z - from.z;
        float length = std::hypot(x, y, z);
        if (length < 0.001f) return;
        // Quaternion rotating the local -Z axis to the ray. A +Z ray needs a half turn.
        float w = length - z, norm = std::hypot(x, y, w);
        XrQuaternionf rotation = norm < 0.00001f ? XrQuaternionf{0, 1, 0, 0} : XrQuaternionf{y / norm, -x / norm, 0, w / norm};
        renderer.aim({rotation, to});
        if (gap > 0.035f) hand.pinched = false;
        if (!hand.pinched && gap <= 0.02f) {
            hand.pinched = true;
            hit(scene, {rotation, to});
        }
    }

    void input(XrTime time, const Scene& scene) {
        XrActiveActionSet active{actions, XR_NULL_PATH};
        XrActionsSyncInfo sync{XR_TYPE_ACTIONS_SYNC_INFO};
        sync.countActiveActionSets = 1;
        sync.activeActionSets = &active;
        if (check(api.xrSyncActions(handle.value, &sync), "xrSyncActions") != XR_SUCCESS) return;
        for (auto& hand : hands) {
            XrActionStateGetInfo info{XR_TYPE_ACTION_STATE_GET_INFO};
            info.action = select;
            info.subactionPath = hand.path;
            XrActionStateBoolean button{XR_TYPE_ACTION_STATE_BOOLEAN};
            check(api.xrGetActionStateBoolean(handle.value, &info, &button), "xrGetActionStateBoolean");
            if (button.isActive) {
                XrSpaceLocation location{XR_TYPE_SPACE_LOCATION};
                check(api.xrLocateSpace(hand.aim, space, time, &location), "xrLocateSpace");
                constexpr auto valid = XR_SPACE_LOCATION_POSITION_VALID_BIT | XR_SPACE_LOCATION_ORIENTATION_VALID_BIT;
                if ((location.locationFlags & valid) == valid) {
                    renderer.aim(location.pose);
                    if (button.changedSinceLastSync && button.currentState) hit(scene, location.pose);
                    continue;
                }
            }
            if (hand.tracker) pinch(hand, time, scene);
        }
    }

    void draw(const Eye& eye, const XrView& view, const std::shared_ptr<const Scene>& scene) {
        uint32_t index;
        XrSwapchainImageAcquireInfo acquire{XR_TYPE_SWAPCHAIN_IMAGE_ACQUIRE_INFO};
        check(api.xrAcquireSwapchainImage(eye.chain, &acquire, &index), "xrAcquireSwapchainImage");
        XrSwapchainImageWaitInfo wait{XR_TYPE_SWAPCHAIN_IMAGE_WAIT_INFO};
        wait.timeout = XR_INFINITE_DURATION;
        check(api.xrWaitSwapchainImage(eye.chain, &wait), "xrWaitSwapchainImage");
        graphics.bind(eye.images.at(index).image, eye.width, eye.height);
        renderer.draw(scene, view, passthrough != XR_NULL_HANDLE);
        graphics.unbind();
        XrSwapchainImageReleaseInfo release{XR_TYPE_SWAPCHAIN_IMAGE_RELEASE_INFO};
        check(api.xrReleaseSwapchainImage(eye.chain, &release), "xrReleaseSwapchainImage");
    }

    void frame() {
        XrFrameWaitInfo wait{XR_TYPE_FRAME_WAIT_INFO};
        XrFrameState frame{XR_TYPE_FRAME_STATE};
        check(api.xrWaitFrame(handle.value, &wait, &frame), "xrWaitFrame");
        XrFrameBeginInfo begin{XR_TYPE_FRAME_BEGIN_INFO};
        check(api.xrBeginFrame(handle.value, &begin), "xrBeginFrame");

        XrFrameEndInfo end{XR_TYPE_FRAME_END_INFO};
        end.displayTime = frame.predictedDisplayTime;
        end.environmentBlendMode = XR_ENVIRONMENT_BLEND_MODE_OPAQUE;
        const XrCompositionLayerBaseHeader* layers[2 + maxPanels]{};
        XrCompositionLayerPassthroughFB background{XR_TYPE_COMPOSITION_LAYER_PASSTHROUGH_FB};
        XrCompositionLayerProjection projection{XR_TYPE_COMPOSITION_LAYER_PROJECTION};
        XrCompositionLayerProjectionView views[2]{};
        if (frame.shouldRender) {
            callbacks.frame(frame.predictedDisplayTime / 1e6);
            XrViewLocateInfo locate{XR_TYPE_VIEW_LOCATE_INFO};
            locate.viewConfigurationType = stereo;
            locate.displayTime = frame.predictedDisplayTime;
            locate.space = space;
            XrViewState viewState{XR_TYPE_VIEW_STATE};
            XrView poses[2]{{XR_TYPE_VIEW}, {XR_TYPE_VIEW}};
            uint32_t count = 0;
            check(api.xrLocateViews(handle.value, &locate, &viewState, 2, &count, poses), "xrLocateViews");
            constexpr auto valid = XR_VIEW_STATE_POSITION_VALID_BIT | XR_VIEW_STATE_ORIENTATION_VALID_BIT;
            if (count == 2 && (viewState.viewStateFlags & valid) == valid) {
                static const auto emptyScene = std::make_shared<const Scene>();
                auto scene = callbacks.scene();
                if (!scene) scene = emptyScene;
                renderer.clearAim();
                if (state == XR_SESSION_STATE_FOCUSED) input(end.displayTime, *scene);
                for (size_t i = 0; i < eyes.size(); ++i) {
                    const auto& eye = eyes[i];
                    draw(eye, poses[i], scene);
                    views[i].type = XR_TYPE_COMPOSITION_LAYER_PROJECTION_VIEW;
                    views[i].pose = poses[i].pose;
                    views[i].fov = poses[i].fov;
                    views[i].subImage.swapchain = eye.chain;
                    views[i].subImage.imageRect.extent = {static_cast<int32_t>(eye.width), static_cast<int32_t>(eye.height)};
                }
                if (passthrough) {
                    background.layerHandle = passthrough;
                    layers[end.layerCount++] = reinterpret_cast<const XrCompositionLayerBaseHeader*>(&background);
                    projection.layerFlags = XR_COMPOSITION_LAYER_BLEND_TEXTURE_SOURCE_ALPHA_BIT;
                }
                projection.space = space;
                projection.viewCount = count;
                projection.views = views;
                layers[end.layerCount++] = reinterpret_cast<const XrCompositionLayerBaseHeader*>(&projection);
                for (size_t i = 0; i < quadCount; ++i)
                    layers[end.layerCount++] = reinterpret_cast<const XrCompositionLayerBaseHeader*>(&quads[i]);
                end.layers = layers;
            }
        }
        // The runtime still needs an empty frame when invisible or tracking is lost.
        check(api.xrEndFrame(handle.value, &end), "xrEndFrame");
    }

    bool events() {
        while (!callbacks.stopped()) {
            XrEventDataBuffer event{XR_TYPE_EVENT_DATA_BUFFER};
            if (check(api.xrPollEvent(api.instance, &event), "xrPollEvent") == XR_EVENT_UNAVAILABLE) return true;
            if (event.type == XR_TYPE_EVENT_DATA_INSTANCE_LOSS_PENDING) return false;
            if (event.type != XR_TYPE_EVENT_DATA_SESSION_STATE_CHANGED) continue;
            const auto& change = reinterpret_cast<const XrEventDataSessionStateChanged&>(event);
            if (change.session != handle.value) continue;
            state = change.state;
            if (state == XR_SESSION_STATE_READY && !running) {
                XrSessionBeginInfo info{XR_TYPE_SESSION_BEGIN_INFO};
                info.primaryViewConfigurationType = stereo;
                check(api.xrBeginSession(handle.value, &info), "xrBeginSession");
                running = true;
                if (!notified) {
                    notified = true;
                    callbacks.started(quadCount != 0);
                }
            } else if (state == XR_SESSION_STATE_STOPPING && running) {
                check(api.xrEndSession(handle.value), "xrEndSession");
                running = false;
            } else if (state == XR_SESSION_STATE_EXITING || state == XR_SESSION_STATE_LOSS_PENDING) {
                return false;
            }
        }
        return false;
    }
};
} // namespace

bool hasHeadset(const Options& options) {
    Headset headset(options);
    auto result = headset.find(options);
    if (result == XR_ERROR_FORM_FACTOR_UNAVAILABLE || result == XR_ERROR_FORM_FACTOR_UNSUPPORTED ||
        result == XR_ERROR_FEATURE_UNSUPPORTED) return false;
    return check(result, "xrGetSystem") == XR_SUCCESS;
}

void runSession(const Options& options, const Callbacks& callbacks) {
    if (callbacks.stopped()) return;
    Headset headset(options);
    auto result = headset.find(options);
    if (result == XR_ERROR_FEATURE_UNSUPPORTED) throw std::runtime_error("This headset lacks a requested OpenXR feature");
    check(result, "xrGetSystem");
    Api api{headset.loader.get, headset.instance.value};
    Graphics graphics(api.instance, headset.system, api.get);
    Session session{api, graphics, callbacks};
    XrSessionCreateInfo info{XR_TYPE_SESSION_CREATE_INFO};
    info.next = graphics.binding();
    info.systemId = headset.system;
    check(api.xrCreateSession(api.instance, &info, &session.handle.value), "xrCreateSession");
    session.createSpace(headset.features);
    session.createEyes(headset.system);
    session.createActions(headset.features);
    if (options.handTracking) session.createHands(headset.features);
    if (options.passthrough) session.createPassthrough();
    session.createPanels(headset.system, options.panels);
    while (session.events()) {
        if (session.running) session.frame();
        else std::this_thread::sleep_for(std::chrono::milliseconds(10));
    }
}
} // namespace crossbind::xr
