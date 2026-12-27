#pragma once

#include "scene.hpp"

#include <memory>

namespace crossbind::xr {

// Lives on the session's graphics thread, wholly within the lifetime of its current context.
class Draw {
public:
    Draw();
    ~Draw();
    Draw(const Draw&) = delete;
    Draw& operator=(const Draw&) = delete;

    void clearAim() { aims_ = 0; }
    void aim(const XrPosef& pose) {
        if (aims_ < hands_.size()) hands_[aims_++] = pose;
    }
    void draw(const std::shared_ptr<const Scene>& scene, const XrView& eye, bool passthrough);

private:
    unsigned program_ = 0, array_ = 0, buffer_ = 0;
    int camera_ = -1, count_ = 0, pointerCount_ = 0;
    Vec3 clear_{};
    std::array<XrPosef, 2> hands_{};
    std::size_t aims_ = 0;
    std::shared_ptr<const Scene> last_;
};

} // namespace crossbind::xr
