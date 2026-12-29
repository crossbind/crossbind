import {
    AmbientLight, BoxGeometry, CanvasTexture, Color, DirectionalLight, DoubleSide, Group,
    Matrix4, Mesh, MeshBasicMaterial, MeshLambertMaterial, PerspectiveCamera, PlaneGeometry, Raycaster,
    Scene, WebGLRenderer,
} from 'three';
import { panelLayers } from './layers-web.js';

function label(text) {
    const canvas = document.createElement('canvas');
    // Fit a long line into a single GPU texture. Its plane still has the full width in metres.
    canvas.width = Math.min(2048, Math.ceil([...text].length * 76.8));
    canvas.height = 128;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('xr: could not create a text canvas');
    context.font = '118px monospace';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillStyle = 'white';
    context.fillText(text, canvas.width / 2, 64, canvas.width);
    return new CanvasTexture(canvas);
}

// Reuse geometry across all objects and retain materials/textures when only a transform changes.
function world() {
    const scene = new Scene(), objects = new Group();
    const cube = new BoxGeometry(), plane = new PlaneGeometry();
    const sun = new DirectionalLight(0xffffff, 2.2);
    sun.position.set(3, 5, 4);
    scene.add(objects, sun, new AmbientLight(0xffffff, 1.4));
    scene.background = new Color();
    const meshes = new Map();
    function remove(mesh) {
        objects.remove(mesh);
        meshes.delete(mesh.name);
        mesh.material.map?.dispose();
        mesh.material.dispose();
    }
    function render({ background, objects: nodes }) {
        scene.background.set(background);
        const retained = new Set();
        for (const node of nodes) {
            if (node.text === '') continue;
            retained.add(node.id);
            let mesh = meshes.get(node.id);
            if (mesh?.userData === node) continue;
            if (mesh && mesh.userData.type !== node.type) {
                remove(mesh);
                mesh = null;
            }
            if (!mesh) {
                mesh = node.type === 'box'
                    ? new Mesh(cube, new MeshLambertMaterial())
                    : new Mesh(plane, new MeshBasicMaterial({ transparent: true, side: DoubleSide, depthWrite: false }));
                mesh.name = node.id;
                meshes.set(node.id, mesh);
                objects.add(mesh);
            }
            mesh.position.fromArray(node.position);
            mesh.rotation.set(...node.rotation);
            mesh.material.color.set(node.color);
            if (node.type === 'box') mesh.scale.fromArray(node.size);
            else {
                if (mesh.userData.text !== node.text) {
                    const texture = label(node.text);
                    mesh.material.map?.dispose();
                    mesh.material.map = texture;
                }
                mesh.scale.set(node.size * 0.6 * [...node.text].length, node.size, 1);
            }
            mesh.userData = node;
        }
        for (const [id, mesh] of meshes) if (!retained.has(id)) remove(mesh);
    }
    function dispose() {
        for (const mesh of meshes.values()) remove(mesh);
        cube.dispose();
        plane.dispose();
    }
    return { scene, objects, render, dispose };
}

function pointControllers(session, renderer, scene, select) {
    const geometry = new BoxGeometry(0.003, 0.003, 2).translate(0, 0, -1);
    const material = new MeshBasicMaterial({ color: 0x90e0ff, transparent: true, opacity: 0.6 });
    const pointers = [new Mesh(geometry, material), new Mesh(geometry, material)];
    for (const mesh of pointers) mesh.matrixAutoUpdate = false;
    scene.add(...pointers);
    function pose(frame, source) {
        const space = renderer.xr.getReferenceSpace();
        return source && space && frame.getPose(source.targetRaySpace, space);
    }
    function hit({ frame, inputSource }) {
        // Selection uses the pose at the event, which can differ from the last rendered pose.
        const target = pose(frame, inputSource);
        if (!target) return;
        const matrix = new Matrix4().fromArray(target.transform.matrix);
        select(({ ray }) => {
            ray.origin.setFromMatrixPosition(matrix);
            ray.direction.set(0, 0, -1).transformDirection(matrix);
        });
    }
    session.addEventListener('select', hit);
    return {
        update(frame) {
            // Read current sources, including those attached while the renderer chunk was loading.
            for (let i = 0; i < pointers.length; i++) {
                const mesh = pointers[i], target = pose(frame, session.inputSources[i]);
                mesh.visible = !!target;
                if (target) {
                    mesh.matrix.fromArray(target.transform.matrix);
                    mesh.matrixWorldNeedsUpdate = true;
                }
            }
        },
        dispose() {
            session.removeEventListener('select', hit);
            geometry.dispose();
            material.dispose();
        },
    };
}

export async function openRenderer(session, canvas, events, Renderer = WebGLRenderer, layers = []) {
    const immersive = session !== null;
    let renderer, view, pointers, panels, closed = false;
    const camera = new PerspectiveCamera(65, 1, 0.05, 1000);
    const ray = new Raycaster(undefined, undefined, camera.near, camera.far);
    let width, height;
    function resize() {
        const w = renderer.domElement.clientWidth || 1, h = renderer.domElement.clientHeight || 1;
        if (w === width && h === height) return;
        width = w;
        height = h;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
    }
    function select(aim) {
        aim(ray);
        view.objects.updateWorldMatrix(true, true);
        const [hit] = ray.intersectObjects(view.objects.children, false);
        events.onSelect(hit?.object.name ?? null);
    }
    function click(event) {
        const { left, top, width, height } = renderer.domElement.getBoundingClientRect();
        if (!width || !height) return;
        const x = 2 * (event.clientX - left) / width - 1;
        const y = 1 - 2 * (event.clientY - top) / height;
        select(ray => ray.setFromCamera({ x, y }, camera));
    }
    function frame(time, xrFrame) {
        // Three runs the window's loop until the headset takes over.
        if (closed || (immersive && !xrFrame)) return;
        events.onFrame(time);
        if (immersive) pointers.update(xrFrame);
        else resize();
        panels?.draw(xrFrame);
        renderer.render(view.scene, camera);
    }
    function close() {
        if (closed) return;
        closed = true;
        session?.removeEventListener('end', close);
        renderer?.setAnimationLoop(null);
        pointers?.dispose();
        panels?.dispose();
        renderer?.domElement.removeEventListener('click', click);
        view?.dispose();
        renderer?.dispose();
        if (renderer && !canvas) {
            renderer.domElement.remove();
            renderer.forceContextLoss();
        }
        events.onEnd();
    }
    try {
        renderer = new Renderer({ canvas, antialias: true });
        view = world();
        if (immersive) {
            renderer.xr.enabled = true;
            pointers = pointControllers(session, renderer, view.scene, select);
            renderer.setAnimationLoop(frame);
            // Let Three restore its framebuffer and input sources before disposing the renderer.
            const connected = renderer.xr.setSession(session);
            session.addEventListener('end', close);
            await connected;
            if (closed) throw new Error('xr: session ended during setup');
        } else {
            camera.position.y = 1.6;
            camera.updateMatrixWorld();
            if (!canvas) {
                Object.assign(renderer.domElement.style, { width: '100%', height: '100vh', display: 'block' });
                document.body.appendChild(renderer.domElement);
            }
            renderer.domElement.addEventListener('click', click);
            resize();
            renderer.setAnimationLoop(frame);
        }
        if (layers.length) panels = panelLayers(session, renderer, view.scene, layers);
    } catch (error) {
        if (session && !closed) await session.end().catch(() => {});
        close();
        throw error;
    }
    return {
        canvas: renderer.domElement,
        get compositionLayers() { return panels?.active === true; },
        render: view.render,
        async end() {
            if (session && !closed) await session.end();
            close();
        },
    };
}
