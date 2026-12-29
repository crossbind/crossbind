#pragma once

#include "scene.hpp"

#include <memory>

namespace crossbind::xr {

struct DrawPanels;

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
    void setPanels(const std::vector<Panel>& panels);
    void panel(size_t index);

private:
    unsigned program_ = 0, array_ = 0, buffer_ = 0;
    int camera_ = -1, count_ = 0, pointerCount_ = 0;
    Vec3 clear_{};
    std::array<XrPosef, 2> hands_{};
    std::size_t aims_ = 0;
    std::shared_ptr<const Scene> last_;
    std::shared_ptr<DrawPanels> panels_;
};

} // namespace crossbind::xr
