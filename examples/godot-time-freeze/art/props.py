"""Everything that stands in the lab: assets/props.glb, one object for each name the game asks for.

blender --background --factory-startup --python art/props.py -- [picture]
"""
import math
import os
import sys

import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from kit import box, export, join, material, place, reset, tube  # noqa: E402

PICTURE = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else None


def frame(name, width, height, thick, paint):
    """A steel frame around an opening whose floor is at 0."""
    half, t = width / 2, thick
    parts = []
    for side in (-1, 1):
        x = side * (half + t / 2 + 0.01)
        parts += [box('web', (x - t / 2, 0, -0.02), (x + t / 2, height + t, 0.02), paint, bevel=0.004)]
        for z in (-0.13, 0.11):
            parts.append(box('flange', (x - t / 2 - 0.02, 0, z), (x + t / 2 + 0.02, height + t, z + 0.02), paint, bevel=0.004))
        parts.append(box('foot', (x - t, 0, -0.24), (x + t, 0.025, 0.24), paint, bevel=0.004))
        for dx in (-0.6, 0.6):
            for z in (-0.19, 0.19):
                parts.append(tube('bolt', (x + dx * t, 0.025, z), (x + dx * t, 0.05, z), 0.014, 'steel', sides=6))
    for z in (-0.13, 0.11):
        parts.append(box('top', (-half - t, height + 0.01, z), (half + t, height + 0.01 + t, z + 0.02), paint, bevel=0.004))
    parts.append(box('top web', (-half - t, height + 0.01 + t / 2 - 0.02, -0.13), (half + t, height + 0.01 + t / 2 + 0.02, 0.13), paint, bevel=0.004))
    return join(name, parts)


def pane_frame():
    parts = []
    for side in (-1, 1):
        x = side * 0.825
        parts.append(box('post', (x - 0.025, 0, -0.03), (x + 0.025, 2.25, 0.03), 'dark', bevel=0.005))
        parts.append(box('foot', (x - 0.05, 0, -0.2), (x + 0.05, 0.03, 0.2), 'dark', bevel=0.005))
    parts.append(box('head', (-0.85, 2.2, -0.03), (0.85, 2.25, 0.03), 'dark', bevel=0.005))
    return join('pane_frame', parts)


def pedestal():
    return join('pedestal', [
        box('foot', (-0.2, 0, -0.2), (0.2, 0.06, 0.2), 'dark', bevel=0.01), box('stem', (-0.15, 0.06, -0.15), (0.15, 0.96, 0.15), 'white', bevel=0.012),
        box('top', (-0.17, 0.96, -0.17), (0.17, 1.0, 0.17), 'dark', bevel=0.008), box('glow', (-0.155, 0.945, -0.155), (0.155, 0.957, 0.155), 'glow'),
    ])


def charge():
    parts = [tube('leg', (0.25 * math.cos(a), 0, 0.25 * math.sin(a)), (0, 1.05, 0), 0.014, 'steel', sides=10) for a in (0.5, 2.6, 4.7)]
    parts += [box('case', (-0.2, 1.05, -0.12), (0.2, 1.5, 0.12), 'dark', bevel=0.02), box('face', (-0.15, 1.3, 0.118), (0.15, 1.44, 0.124), 'red glow')]
    for x in (-0.13, 0, 0.13):
        parts.append(tube('stick', (x, 1.09, 0.13), (x, 1.27, 0.13), 0.042, 'red', bevel=0.006))
    return join('charge', parts)


def turret():
    """Its barrel's mouth is at (0, 1.25, 0.55), and it points along +z."""
    parts = [tube('foot', (0, 0, 0), (0, 0.05, 0), 0.3, 'dark', sides=28, bevel=0.01), tube('stem', (0, 0.05, 0), (0, 0.95, 0), 0.07, 'steel', sides=18),
             tube('ring', (0, 0.93, 0), (0, 1.02, 0), 0.15, 'dark', sides=28, bevel=0.01), box('body', (-0.16, 1.02, -0.3), (0.16, 1.42, 0.18), 'white', bevel=0.035),
             box('stripe', (-0.163, 1.33, -0.2), (0.163, 1.37, 0.1), 'yellow'), tube('barrel', (0, 1.25, 0.15), (0, 1.25, 0.55), 0.032, 'steel', sides=18),
             tube('sleeve', (0, 1.25, 0.15), (0, 1.25, 0.36), 0.055, 'dark', sides=18, bevel=0.006), tube('mouth', (0, 1.25, 0.49), (0, 1.25, 0.55), 0.045, 'dark', sides=18, bevel=0.005),
             tube('eye', (0.09, 1.36, 0.17), (0.09, 1.36, 0.195), 0.026, 'red glow', sides=16), box('magazine', (-0.25, 1.1, -0.16), (-0.16, 1.32, 0.06), 'dark', bevel=0.012)]
    return join('turret', parts)


def plate():
    """A round steel target of radius 0.25, looking along +y as the physics core's cylinder does."""
    return join('plate', [tube('disc', (0, -0.025, 0), (0, 0.025, 0), 0.25, 'steel', sides=40, bevel=0.008), tube('ring', (0, 0.0255, 0), (0, 0.028, 0), 0.2, 'red', sides=40),
                          tube('ring', (0, 0.0285, 0), (0, 0.03, 0), 0.13, 'white', sides=32), tube('bull', (0, 0.0305, 0), (0, 0.032, 0), 0.06, 'red', sides=24)])


def drum():
    parts = [tube('body', (0, 0.02, 0), (0, 0.86, 0), 0.28, 'red', sides=36, bevel=0.012)]
    for y in (0.04, 0.3, 0.58, 0.84):
        parts.append(tube('rib', (0, y - 0.014, 0), (0, y + 0.014, 0), 0.292, 'red', sides=36, bevel=0.006))
    parts += [tube('band', (0, 0.38, 0), (0, 0.5, 0), 0.2835, 'yellow', sides=36), tube('cap', (0.14, 0.86, 0), (0.14, 0.885, 0), 0.035, 'steel', sides=14)]
    return join('drum', parts)


def console():
    """The button is an object of its own; its place on the console is (0, 0.86, 0.02)."""
    return join('console', [
        box('foot', (-0.3, 0, -0.16), (0.3, 0.04, 0.16), 'dark', bevel=0.008), box('stem', (-0.2, 0.04, -0.09), (0.2, 0.72, 0.09), 'white', bevel=0.012),
        box('desk', (-0.3, 0.7, -0.17), (0.3, 0.82, 0.19), 'dark', bevel=0.02), tube('collar', (0, 0.82, 0.02), (0, 0.845, 0.02), 0.095, 'yellow', sides=32, bevel=0.006),
        box('strip', (-0.24, 0.8205, -0.13), (0.24, 0.823, -0.11), 'glow'),
    ])


def button():
    return join('button', [tube('cap', (0, 0, 0), (0, 0.05, 0), 0.075, 'red', sides=32, bevel=0.014)])


def table():
    return join('table', [tube('foot', (0, 0, 0), (0, 0.03, 0), 0.26, 'dark', sides=32, bevel=0.008), tube('stem', (0, 0.03, 0), (0, 0.78, 0), 0.045, 'steel', sides=18),
                          box('top', (-0.56, 0.78, -0.44), (0.56, 0.82, 0.44), 'dark', bevel=0.012), box('edge', (-0.55, 0.819, -0.43), (0.55, 0.822, 0.43), 'screen')])


def bullet():
    """Along +y, 11 cm: large enough to see and hold."""
    return join('bullet', [tube('case', (0, -0.055, 0), (0, 0.012, 0), 0.0165, 'brass', sides=18, bevel=0.002), tube('tip', (0, 0.012, 0), (0, 0.044, 0), 0.0155, 'copper', sides=18, end_radius=0.0095),
                           tube('point', (0, 0.044, 0), (0, 0.055, 0), 0.0095, 'copper', sides=18, end_radius=0.002)])


def rebar():
    """The steel that stays when the wall is gone, in short lengths, so that it can bend."""
    def bar(start, end, lengths=12):
        at = lambda i: tuple(a + (b - a) * i / lengths for a, b in zip(start, end))
        return [tube('bar', at(i), at(i + 1), 0.008, 'rust', sides=6) for i in range(lengths)]

    upright = [part for i in range(15) for part in bar((-2.1 + i * 0.3, 0, 0.03), (-2.1 + i * 0.3, 2.8, 0.03))]
    level = [part for i in range(9) for part in bar((-2.2, 0.2 + i * 0.3, 0.046), (2.2, 0.2 + i * 0.3, 0.046))]
    return join('rebar', upright + level)


def look(objects):
    """All of them side by side, to check the shapes."""
    colors = {'dark': (0.04, 0.04, 0.045), 'white': (0.6, 0.6, 0.58), 'yellow': (0.8, 0.45, 0.03), 'red': (0.5, 0.03, 0.02), 'steel': (0.45, 0.45, 0.47), 'brass': (0.7, 0.45, 0.15), 'copper': (0.6, 0.25, 0.12), 'rust': (0.25, 0.1, 0.05)}
    for one in bpy.data.materials:
        one.use_nodes = True
        shader = one.node_tree.nodes['Principled BSDF']
        shader.inputs['Base Color'].default_value = (*colors.get(one.name, (0.2, 0.8, 1) if one.name == 'glow' else (1, 0.1, 0.05)), 1)
        shader.inputs['Metallic'].default_value = float(one.name in ('steel', 'brass', 'copper'))
        shader.inputs['Roughness'].default_value = 0.35
    x = -5.5
    for one in objects:
        one.location.x = x + one.dimensions.x / 2
        if one.name == 'bullet':
            one.scale, one.location.z = (4, 4, 4), 0.5
        x += one.dimensions.x + 0.25
    scene = bpy.context.scene
    world = scene.world = bpy.data.worlds.new('sky')
    world.use_nodes = True
    world.node_tree.nodes['Background'].inputs[0].default_value = (0.5, 0.55, 0.6, 1)
    lamp = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN'))
    lamp.data.energy, lamp.rotation_euler = 3, (0.7, 0.3, 0.4)
    camera = bpy.data.objects.new('camera', bpy.data.cameras.new('camera'))
    for one in (lamp, camera):
        scene.collection.objects.link(one)
    camera.location, camera.rotation_euler = ((x - 5.5) / 2, -9, 2.6), (math.radians(80), 0, 0)
    camera.data.type, camera.data.ortho_scale = 'ORTHO', x + 5.9
    scene.camera, scene.cycles.samples = camera, 24
    scene.render.resolution_x, scene.render.resolution_y, scene.render.filepath = 1600, 500, PICTURE
    bpy.ops.render.render(write_still=True)


reset()
made = [frame('wall_frame', 4.4, 2.8, 0.16, 'yellow'), pane_frame(), pedestal(), charge(), turret(), plate(), drum(), console(), button(), table(), bullet(), rebar()]
if PICTURE:
    look(made)
else:
    export(os.path.join(HERE, '..', 'assets', 'props.glb'), made)
    print('props:', {one.name: len(one.data.polygons) for one in made})
