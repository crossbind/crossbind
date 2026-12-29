import { DataTexture, Euler, LinearFilter, Mesh, MeshBasicMaterial, PlaneGeometry, Quaternion, SRGBColorSpace } from 'three';

// The compositor expects premultiplied alpha. WebGL uploads rows from the bottom.
function textureBytes({ width, height, pixels }) {
    const bytes = new Uint8Array(pixels.length);
    for (let y = 0; y < height; ++y) {
        let from = y * width * 4;
        let to = (height - y - 1) * width * 4;
        for (let x = 0; x < width; ++x, from += 4, to += 4) {
            const alpha = pixels[from + 3];
            bytes[to + 3] = alpha;
            for (let i = 0; i < 3; ++i) bytes[to + i] = Math.round(pixels[from + i] * alpha / 255);
        }
    }
    return bytes;
}

function uploadGL(gl, texture, width, height, bytes) {
    // Leave Three's texture cache and WebGL unpack state in sync. The XR texture is borrowed
    // only for this frame; allocating storage or changing its size is forbidden.
    const previous = gl.getParameter(gl.TEXTURE_BINDING_2D);
    const unpack = gl.getParameter(gl.PIXEL_UNPACK_BUFFER_BINDING);
    const settings = [
        [gl.UNPACK_ALIGNMENT, 1], [gl.UNPACK_FLIP_Y_WEBGL, false], [gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false],
        [gl.UNPACK_ROW_LENGTH, 0], [gl.UNPACK_SKIP_PIXELS, 0], [gl.UNPACK_SKIP_ROWS, 0],
    ].map(([key, value]) => [key, value, gl.getParameter(key)]);
    try {
        gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER, null);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        for (const [key, value] of settings) gl.pixelStorei(key, value);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, bytes);
    } finally {
        for (const [key, , old] of settings) gl.pixelStorei(key, old);
        gl.bindTexture(gl.TEXTURE_2D, previous);
        gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER, unpack);
    }
}

function quad(binding, space, panel) {
    const [x, y, z] = panel.position;
    const turn = new Quaternion().setFromEuler(new Euler(...panel.rotation));
    return binding.createQuadLayer({
        space, transform: new globalThis.XRRigidTransform({ x, y, z }, turn),
        width: panel.size[0], height: panel.size[1], viewPixelWidth: panel.width, viewPixelHeight: panel.height,
        isStatic: true, layout: 'mono', textureType: 'texture',
    });
}

function plane(scene, panel, index) {
    const map = new DataTexture(panel.pixels, panel.width, panel.height);
    map.flipY = true;
    map.minFilter = map.magFilter = LinearFilter;
    map.colorSpace = SRGBColorSpace;
    map.needsUpdate = true;
    const material = new MeshBasicMaterial({ map, transparent: true, depthTest: false, depthWrite: false, toneMapped: false });
    const mesh = new Mesh(new PlaneGeometry(...panel.size), material);
    mesh.position.fromArray(panel.position);
    mesh.rotation.set(...panel.rotation);
    mesh.renderOrder = 1000 + index;
    scene.add(mesh);
    return () => {
        scene.remove(mesh);
        map.dispose();
        material.dispose();
        mesh.geometry.dispose();
    };
}

export function panelLayers(session, renderer, scene, panels) {
    const layers = [], textures = [], remove = [];
    let original, binding, attached = false;
    function detach() {
        if (attached) {
            attached = false;
            try {
                // Preserve unrelated composition layers if another owner has added one.
                const active = session.renderState?.layers;
                const remaining = active?.some(layer => layers.includes(layer))
                    ? active.filter(layer => !layers.includes(layer)) : original;
                session.updateRenderState({ layers: remaining });
            } catch {
                // A session which is already ending no longer accepts render state changes.
            }
        }
        textures.length = 0;
        for (const layer of layers.splice(0)) layer.destroy();
    }
    function fallback() {
        detach();
        panels.forEach((panel, i) => remove.push(plane(scene, panel, i)));
    }
    if (session?.enabledFeatures?.includes('layers') && globalThis.XRRigidTransform) {
        try {
            binding = renderer.xr.getBinding();
            const base = renderer.xr.getBaseLayer();
            const space = renderer.xr.getReferenceSpace();
            // updateRenderState is applied on the next XR frame. Three's projection layer
            // may not yet appear in session.renderState when setSession resolves.
            const active = session.renderState?.layers;
            original = active?.includes(base) ? [...active] : [base];
            if (base && space && binding?.createQuadLayer && binding.getSubImage) {
                for (const panel of panels) {
                    const layer = quad(binding, space, panel);
                    layers.push(layer);
                    layer.blendTextureSourceAlpha = true;
                    // Keep pixel conversion outside the headset's frame loop, even if the
                    // compositor asks for a redraw after a period of lost visibility.
                    textures.push(textureBytes(panel));
                }
                session.updateRenderState({ layers: [...original, ...layers] });
                attached = true;
            }
        } catch {
            // A compositor can accept fewer layers than the runtime API exposes.
        }
    }
    if (!attached) fallback();
    return {
        get active() { return attached; },
        draw(frame) {
            if (!attached) return;
            try {
                for (const [i, layer] of layers.entries()) {
                    if (!layer.needsRedraw) continue;
                    const { colorTexture } = binding.getSubImage(layer, frame);
                    const { width, height } = panels[i];
                    uploadGL(renderer.getContext(), colorTexture, width, height, textures[i]);
                }
            } catch {
                fallback();
            }
        },
        dispose() {
            detach();
            for (const dispose of remove.splice(0)) dispose();
        },
    };
}
