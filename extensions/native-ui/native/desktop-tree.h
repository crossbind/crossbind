#pragma once
#include "options.h"
#include <algorithm>

namespace nativeui {

// The page numbers events and patches in preorder, including containers.
// Preserve sibling keys separately so a reorder can keep the platform view.
struct DesktopNode {
    Value props;
    std::vector<size_t> children;
    const std::string &kind() const { return props["type"].asString(); }
    bool horizontal() const { return kind() == "stack" && props["direction"].asString() == "horizontal"; }
    bool group() const { return kind() == "stack" || kind() == "scroll"; }
};

struct DesktopTree {
    int revision = -1;
    std::vector<DesktopNode> nodes;

    // checkTree has validated the wire shape. Resolve all targets and the
    // constraints that depend on existing widgets before touching any view.
    enum class Result { applied, resync, stale, invalid };
    Result apply(const Value &options) {
        const int next = int(options["revision"].asNumber());
        if (next <= revision) return Result::stale;
        if (options["changes"].isNull()) {
            DesktopTree fresh;
            fresh.append(options["tree"]);
            nodes.swap(fresh.nodes);
        } else {
            if (options["base"].asNumber() != revision) return Result::resync;
            const auto &changes = options["changes"].asArray();
            for (const auto &change : changes) {
                size_t index = size_t(change["index"].asNumber()) - 1;
                if (index >= nodes.size() || nodes[index].kind() != change["type"].asString()) return Result::invalid;
                const auto &old = nodes[index].props;
                const auto &value = change["value"];
                if (value.isNull()) continue;
                if (nodes[index].kind() == "stepper") {
                    double n = value.asNumber(), min = old["min"].asNumber();
                    if (n < min || n > old["max"].asNumber() || std::fmod(n - min, old["step"].asNumber()))
                        return Result::invalid;
                }
                if (nodes[index].kind() == "picker" || nodes[index].kind() == "segments") {
                    const auto &items = old["items"].asArray();
                    if (std::none_of(items.begin(), items.end(), [&](const auto &item) {
                        return item.asString() == value.asString();
                    })) return Result::invalid;
                }
            }
            for (const auto &change : changes) {
                auto &node = nodes[size_t(change["index"].asNumber()) - 1];
                auto fields = node.props.asObject();
                for (const auto &[key, value] : change.asObject()) {
                    if (key == "type" || key == "index" || key == "expected") continue;
                    auto it = std::find_if(fields.begin(), fields.end(), [&](const auto &field) { return field.first == key; });
                    if (it == fields.end()) fields.emplace_back(key, value);
                    else it->second = value;
                }
                node.props = std::move(fields);
            }
        }
        revision = next;
        return Result::applied;
    }

private:
    size_t append(const Value &item) {
        size_t index = nodes.size();
        nodes.push_back({item, {}});
        if (nodes[index].group()) {
            for (const auto &child : item["children"].asArray()) {
                size_t childIndex = append(child);
                nodes[index].children.push_back(childIndex);
            }
        }
        return index;
    }
};

// Logical top-left coordinates. Each backend supplies intrinsic sizes for
// its own widgets. Scroll children are placed in document coordinates.
struct DesktopFrame { double x = 0, y = 0, width = 0, height = 0; };
struct DesktopLayout {
    std::vector<DesktopFrame> frames, natural;
    std::vector<double> documentHeight;

    template<typename Measure>
    void update(const DesktopTree &tree, double width, double height, bool rtl, Measure measure) {
        const auto &nodes = tree.nodes;
        frames.resize(nodes.size());
        natural.resize(nodes.size());
        documentHeight.resize(nodes.size());
        for (size_t i = nodes.size(); i-- > 0;) {
            const auto &node = nodes[i];
            const auto &props = node.props;
            auto &size = natural[i];
            if (!node.group()) size = measure(i);
            else {
                double main = 0, cross = 0;
                const bool row = node.horizontal();
                for (size_t child : node.children) {
                    const auto &s = natural[child];
                    main += row ? s.width : s.height;
                    cross = std::max(cross, row ? s.height : s.width);
                }
                if (!node.children.empty()) main += (node.children.size() - 1) * props["spacing"].asNumber();
                const double edges = 2 * props["padding"].asNumber();
                size.width = edges + (row ? main : cross);
                size.height = edges + (row ? cross : main);
                if (node.kind() == "scroll") {
                    documentHeight[i] = size.height;
                    size.height = props["height"].asNumber(size.height);
                }
            }
            size.width = props["layout"]["width"].asNumber(size.width);
            size.height = props["layout"]["height"].asNumber(size.height);
        }
        frames[0] = {0, 0, width, height};
        for (size_t i = 0; i < nodes.size(); ++i) {
            const auto &node = nodes[i];
            if (!node.group()) continue;
            const auto &p = node.props;
            const double inset = p["padding"].asNumber();
            double gap = p["spacing"].asNumber();
            const bool row = node.horizontal();
            const double w = frames[i].width;
            const double h = node.kind() == "scroll"
                ? std::max(frames[i].height, documentHeight[i]) : frames[i].height;
            const double cross = std::max(0., (row ? h : w) - 2 * inset);
            double free = (row ? w : h) - 2 * inset;
            double totalFlex = 0;
            if (!node.children.empty()) free -= gap * (node.children.size() - 1);
            for (size_t j : node.children) {
                double flex = nodes[j].props["layout"]["flex"].asNumber(0);
                if (flex > 0) totalFlex += flex;
                else free -= row ? natural[j].width : natural[j].height;
            }
            free = std::max(0., free);
            double cursor = inset;
            const auto align = p["layout"]["alignItems"].asString("stretch");
            const auto justify = p["layout"]["justifyContent"].asString("start");
            if (!totalFlex) {
                if (justify == "center") cursor += free / 2;
                if (justify == "end") cursor += free;
                if (justify == "space-between" && node.children.size() > 1) gap += free / (node.children.size() - 1);
            }
            for (size_t j : node.children) {
                const auto &s = nodes[j].props["layout"];
                const double flex = s["flex"].asNumber(0);
                double length = flex > 0 ? free * (flex / totalFlex) : row ? natural[j].width : natural[j].height;
                double extent = row ? natural[j].height : natural[j].width;
                if (align == "stretch" && s[row ? "height" : "width"].isNull()
                    && (!row || nodes[j].kind() != "scroll")) extent = cross;
                extent = std::min(cross, extent);
                double offset = inset;
                if (align == "center") offset += (cross - extent) / 2;
                if (align == "end") offset += cross - extent;
                auto &r = frames[j];
                r = row ? DesktopFrame{cursor, offset, length, extent} : DesktopFrame{offset, cursor, extent, length};
                if (rtl) r.x = w - r.width - r.x;
                cursor += length + gap;
            }
        }
    }
};
}
