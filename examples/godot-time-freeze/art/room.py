"""The lab: assets/room.glb, its baked light and the panorama its reflections come from.

blender --background --factory-startup --python art/room.py -- <texture folder> [samples] [picture]

With a picture's path it only renders the player's view there, to look at a change in seconds.
"""
import math
import os
import sys

import bpy
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from kit import box, export, join, material, place, reset, text, tube  # noqa: E402

OUT = os.path.join(HERE, '..', 'assets')
GIVEN = sys.argv[sys.argv.index('--') + 1:]
TEXTURES, SAMPLES = GIVEN[0], int(GIVEN[1]) if len(GIVEN) > 1 else 256
PICTURE = GIVEN[2] if len(GIVEN) > 2 else None
LIGHT_SIZE = 2048
LIGHT_RANGE = 4.0  # what 255 stands for in the baked light; room.gdshader has the same number

X, Y, Z0, Z1 = 4.0, 4.0, -9.0, 3.0
GRAY = {'wall': 0.3, 'ceiling': 0.3, 'metal': 0.35}  # room.gdshader takes as much color out
COLUMNS = [-7.6, -4.6, -1.6, 1.4]


def shell():
    t = 0.3
    parts = [
        box('floor', (-X, -t, Z0), (X, 0, Z1), 'floor'), box('ceiling', (-X, Y, Z0), (X, Y + t, Z1), 'ceiling'),
        box('back', (-X, 0, Z0 - t), (X, Y, Z0), 'wall'), box('front', (-X, 0, Z1), (X, Y, Z1 + t), 'wall'),
        box('left', (-X - t, 0, Z0), (-X, Y, Z1), 'wall'), box('right', (X, 0, Z0), (X + t, Y, Z1), 'wall'),
    ]
    for z in COLUMNS:
        for side in (-1, 1):
            low, high = sorted((side * X, side * (X - 0.22)))
            parts.append(box('column', (low, 0, z - 0.2), (high, Y, z + 0.2), 'wall', bevel=0.02))
        parts.append(box('beam', (-X, Y - 0.32, z - 0.16), (X, Y, z + 0.16), 'ceiling', bevel=0.02))
    for side in (-1, 1):
        low, high = sorted((side * X, side * (X - 0.05)))
        parts.append(box('skirting', (low, 0, Z0), (high, 0.14, Z1), 'dark', bevel=0.006))
    return parts


def services():
    parts = []
    for x, radius, y in ((-3.35, 0.16, 3.42), (3.45, 0.11, 3.5), (3.2, 0.05, 3.52), (3.08, 0.035, 3.52)):
        parts.append(tube('duct', (x, y, Z0), (x, y, Z1), radius, 'metal', sides=24))
        for z in np.arange(Z0 + 1.0, Z1, 1.5):
            parts.append(tube('clamp', (x, y, z - 0.025), (x, y, z + 0.025), radius + 0.014, 'dark', sides=24))
    parts.append(box('tray', (-2.75, 3.5, Z0), (-2.45, 3.53, Z1), 'metal'))
    for side in (-2.75, -2.45):
        parts.append(box('tray', (side - 0.008, 3.5, Z0), (side + 0.008, 3.58, Z1), 'metal'))
    for i, x in enumerate((-2.7, -2.64, -2.59, -2.53)):
        parts.append(tube('cable', (x, 3.55, Z0), (x, 3.55, Z1), 0.016 + 0.004 * (i % 2), 'dark', sides=8))
    # A pipe down each back corner, with its valve.
    for side in (-1, 1):
        parts.append(tube('drop', (side * 3.7, 0, -8.75), (side * 3.7, 3.6, -8.75), 0.06, 'yellow', sides=16))
        parts.append(tube('flange', (side * 3.7, 1.1, -8.75), (side * 3.7, 1.16, -8.75), 0.1, 'metal', sides=16))
    return parts


def fittings():
    parts = []
    for z in (-7.6 + 1.5, -4.6 + 1.5, -1.6 + 1.5, 2.2):
        for x in (-1.35, 1.35):
            parts.append(box('lamp', (x - 0.62, Y - 0.1, z - 0.13), (x + 0.62, Y - 0.04, z + 0.13), 'dark', bevel=0.01))
            parts.append(box('tube', (x - 0.57, Y - 0.108, z - 0.09), (x + 0.57, Y - 0.099, z + 0.09), 'lamp' if z < -2 else 'dim lamp'))
    for z in (-6.1, -3.1, -0.1):
        parts.append(box('vent', (-X, 0.35, z - 0.45), (-X + 0.035, 0.8, z + 0.45), 'metal', bevel=0.006))
        for i in range(7):
            parts.append(box('slat', (-X + 0.03, 0.4 + i * 0.055, z - 0.4), (-X + 0.045, 0.428 + i * 0.055, z + 0.4), 'dark'))
    # The control window on the right, lit from the room behind it.
    parts.append(box('window', (X - 0.03, 1.15, -4.15), (X + 0.01, 2.35, -2.05), 'dark', bevel=0.01))
    parts.append(box('glass', (X - 0.036, 1.23, -4.07), (X - 0.031, 2.27, -2.13), 'screen'))
    for z in (-3.42, -2.78):
        parts.append(box('mullion', (X - 0.05, 1.2, z - 0.02), (X - 0.03, 2.3, z + 0.02), 'dark'))
    # Warm work lights low behind the test wall.
    for side in (-1, 1):
        parts.append(box('work', (side * 3.45 - 0.16, 0.42, -8.6), (side * 3.45 + 0.16, 0.66, -8.52), 'dark', bevel=0.01))
        parts.append(box('work light', (side * 3.45 - 0.13, 0.45, -8.519), (side * 3.45 + 0.13, 0.63, -8.514), 'warm'))
    # The shutter behind the player.
    parts.append(box('shutter', (-1.5, 0, Z1 - 0.05), (1.5, 2.7, Z1), 'shutter'))
    for x in (-1.58, 1.5):
        parts.append(box('jamb', (x, 0, Z1 - 0.1), (x + 0.08, 2.78, Z1), 'yellow', bevel=0.005))
    parts.append(box('lintel', (-1.58, 2.7, Z1 - 0.1), (1.58, 2.78, Z1), 'yellow', bevel=0.005))
    return parts


def markings():
    parts = [box('line', (-X + 0.05, 0.0, -1.06), (X - 0.05, 0.002, -0.98), 'yellow')]
    for i in range(27):
        x = -3.85 + i * 0.29
        parts.append(box('hazard', (x, 0.0, -1.32), (x + 0.12, 0.002, -1.1), 'yellow', turn=0.6))
    parts.append(text('sign', '07', (-X + 0.004, 2.25, -6.1), 1.5, 'white', 90))
    parts.append(text('sign', 'BLAST ZONE', (-X + 0.004, 1.35, -6.1), 0.3, 'white', 90))
    parts.append(text('sign', 'CONTROL', (X - 0.004, 2.55, -3.1), 0.2, 'white', -90))
    parts.append(text('sign', 'STAY BEHIND THE LINE', (-X + 0.004, 1.6, -0.1), 0.2, 'yellow', 90))
    return parts


def paint():
    def principled(name, color, rough, metal=0.0, glow=None, strength=0.0):
        nodes = material(name)
        nodes.use_nodes = True
        shader = nodes.node_tree.nodes['Principled BSDF']
        shader.inputs['Base Color'].default_value = (*color, 1)
        shader.inputs['Roughness'].default_value = rough
        shader.inputs['Metallic'].default_value = metal
        if glow:
            shader.inputs['Emission Color'].default_value = (*glow, 1)
            shader.inputs['Emission Strength'].default_value = strength
        return nodes.node_tree, shader

    for name, image in (('floor', 'concrete_floor_worn_001'), ('wall', 'concrete_wall_008'), ('ceiling', 'concrete_slab_wall'), ('metal', 'metal_plate_02'), ('shutter', 'painted_metal_shutter')):
        tree, shader = principled(name, (1, 1, 1), 0.6)
        node = tree.nodes.new('ShaderNodeTexImage')
        node.image = bpy.data.images.load(os.path.join(TEXTURES, f'{image}_Diffuse.jpg'))
        gray = tree.nodes.new('ShaderNodeHueSaturation')
        gray.inputs['Saturation'].default_value = GRAY.get(name, 1)
        tree.links.new(node.outputs['Color'], gray.inputs['Color'])
        tree.links.new(gray.outputs['Color'], shader.inputs['Base Color'])
    principled('dark', (0.03, 0.032, 0.036), 0.5)
    principled('yellow', (0.75, 0.42, 0.03), 0.5)
    principled('white', (0.7, 0.7, 0.68), 0.6)
    principled('lamp', (0, 0, 0), 0.5, glow=(1.0, 0.95, 0.88), strength=150)
    principled('dim lamp', (0, 0, 0), 0.5, glow=(0.8, 0.9, 1.0), strength=28)
    principled('warm', (0, 0, 0), 0.5, glow=(1.0, 0.45, 0.14), strength=420)
    principled('screen', (0.01, 0.02, 0.03), 0.1, glow=(0.05, 0.3, 0.42), strength=3)


def bake(room):
    room.data.uv_layers.new(name='Light')
    room.data.uv_layers['Light'].active = True
    bpy.ops.object.select_all(action='DESELECT')
    room.select_set(True)
    bpy.context.view_layer.objects.active = room
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(50), island_margin=0.0015, area_weight=0.0)
    bpy.ops.object.mode_set(mode='OBJECT')
    image = bpy.data.images.new('light', LIGHT_SIZE, LIGHT_SIZE, float_buffer=True)
    for slot in room.material_slots:
        nodes = slot.material.node_tree.nodes
        target = nodes.new('ShaderNodeTexImage')
        target.image = image
        for node in nodes:
            node.select = node == target
        nodes.active = target
    # The textures keep the first set of coordinates.
    room.data.uv_layers['UVMap'].active_render = True
    bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, margin=6, use_clear=True)
    return image


def denoised(image):
    """Runs the bake through the compositor's denoiser by way of numpy: a small median keeps edges and takes fireflies."""
    width, height = image.size
    pixels = np.empty(width * height * 4, np.float32)
    image.pixels.foreach_get(pixels)
    light = pixels.reshape(height, width, 4)[..., :3]
    around = np.stack([np.roll(light, (dy, dx), axis=(0, 1)) for dy in (-1, 0, 1) for dx in (-1, 0, 1)])
    middle = np.median(around, axis=0)
    return np.where(np.abs(light - middle) > 0.25 * middle + 0.01, middle, light * 0.4 + middle * 0.6)


def save_light(light):
    height, width, _ = light.shape
    stored = np.ones((height, width, 4), np.float32)
    stored[..., :3] = np.sqrt(np.clip(light / LIGHT_RANGE, 0, 1))
    image = bpy.data.images.new('stored', width, height, alpha=False)
    image.colorspace_settings.name = 'Non-Color'
    image.pixels.foreach_set(stored.ravel())
    image.filepath_raw, image.file_format = os.path.join(OUT, 'room_light.png'), 'PNG'
    image.save()
    print(f'light: mean {light.mean():.3f}, 99% {np.percentile(light, 99):.2f}, over the range {(light > LIGHT_RANGE).mean() * 100:.2f}%')


def panorama(scene):
    camera = bpy.data.objects.new('camera', bpy.data.cameras.new('camera'))
    scene.collection.objects.link(camera)
    camera.location = place(0, 1.6, -3)
    camera.rotation_euler = (math.pi / 2, 0, 0)
    camera.data.type, camera.data.panorama_type = 'PANO', 'EQUIRECTANGULAR'
    scene.camera = camera
    render = scene.render
    render.resolution_x, render.resolution_y, render.resolution_percentage = 1024, 512, 100
    render.image_settings.file_format = 'HDR'
    render.filepath = os.path.join(OUT, 'room_panorama.hdr')
    scene.cycles.use_denoising = True
    bpy.ops.render.render(write_still=True)


def look(scene):
    camera = bpy.data.objects.new('camera', bpy.data.cameras.new('camera'))
    scene.collection.objects.link(camera)
    camera.location = place(0.9, 1.65, 1.6)
    camera.rotation_euler = (math.radians(87), 0, math.radians(8))
    camera.data.lens = 17
    scene.camera = camera
    scene.render.resolution_x, scene.render.resolution_y = 1280, 720
    scene.render.filepath, scene.cycles.use_denoising = PICTURE, True
    scene.view_settings.view_transform = 'AgX'
    bpy.ops.render.render(write_still=True)


def main():
    scene = reset()
    scene.cycles.samples, scene.cycles.max_bounces, scene.cycles.sample_clamp_indirect = SAMPLES, 6, 4
    room = join('room', shell() + services() + fittings() + markings())
    paint()
    if PICTURE:
        return look(scene)
    save_light(denoised(bake(room)))
    panorama(scene)
    export(os.path.join(OUT, 'room.glb'), [room])
    print('room:', len(room.data.polygons), 'faces')


main()
