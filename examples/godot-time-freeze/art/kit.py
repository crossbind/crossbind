"""Shared modelling helpers. Everything is given in the game's axes: y up, the player looks along -z, meters."""
import math

import bmesh
import bpy
from mathutils import Matrix, Vector

TILE = {'floor': 3.0, 'wall': 3.0, 'ceiling': 3.0, 'metal': 1.0, 'shutter': 1.2}


def place(x, y, z):
    return Vector((x, -z, y))


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    preferences = bpy.context.preferences.addons['cycles'].preferences
    preferences.compute_device_type = 'METAL'
    preferences.get_devices()
    for device in preferences.devices:
        device.use = device.type == 'METAL'
    scene.cycles.device = 'GPU'
    return scene


def material(name):
    return bpy.data.materials.get(name) or bpy.data.materials.new(name)


def finish(name, mesh, paint, smooth=False):
    """Box-projects the texture in meters, so that one tile has one size everywhere."""
    mesh.normal_update()
    # Letters bring coordinates of their own, which would come before the light's.
    for old in list(mesh.loops.layers.uv.values()):
        mesh.loops.layers.uv.remove(old)
    layer = mesh.loops.layers.uv.new('UVMap')
    scale = 1 / TILE.get(paint, 1.0)
    for face in mesh.faces:
        face.smooth = smooth
        axis = max(range(3), key=lambda i: abs(face.normal[i]))
        for loop in face.loops:
            x, y, z = loop.vert.co
            loop[layer].uv = ((y, z) if axis == 0 else (x, z) if axis == 1 else (x, y))
            loop[layer].uv *= scale
    data = bpy.data.meshes.new(name)
    mesh.to_mesh(data)
    mesh.free()
    made = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(made)
    data.materials.append(material(paint))
    return made


def box(name, low, high, paint, bevel=0.0, turn=0.0, lean=0.0):
    mesh = bmesh.new()
    bmesh.ops.create_cube(mesh, size=1)
    a, b = place(*low), place(*high)
    size = Vector((abs(b.x - a.x), abs(b.y - a.y), abs(b.z - a.z)))
    bmesh.ops.scale(mesh, vec=size, verts=mesh.verts)
    if bevel:
        bmesh.ops.bevel(mesh, geom=[*mesh.edges], offset=bevel, segments=2, affect='EDGES', profile=0.6)
    bmesh.ops.transform(mesh, matrix=Matrix.Translation((a + b) / 2) @ Matrix.Rotation(turn, 4, 'Z') @ Matrix.Rotation(lean, 4, 'X'), verts=mesh.verts)
    return finish(name, mesh, paint)


def tube(name, start, end, radius, paint, sides=20, end_radius=None, bevel=0.0):
    a, b = place(*start), place(*end)
    mesh = bmesh.new()
    bmesh.ops.create_cone(mesh, cap_ends=True, segments=sides, radius1=radius, radius2=radius if end_radius is None else end_radius, depth=(b - a).length)
    if bevel:
        rims = [edge for edge in mesh.edges if any(len(face.verts) > 4 for face in edge.link_faces)]
        bmesh.ops.bevel(mesh, geom=rims, offset=bevel, segments=2, affect='EDGES', profile=0.6)
    bmesh.ops.transform(mesh, matrix=Matrix.Translation((a + b) / 2) @ (b - a).to_track_quat('Z', 'Y').to_matrix().to_4x4(), verts=mesh.verts)
    made = finish(name, mesh, paint, smooth=True)
    sharpen(made)
    return made


def sharpen(made, angle=math.radians(38)):
    mesh = bmesh.new()
    mesh.from_mesh(made.data)
    for edge in mesh.edges:
        edge.smooth = len(edge.link_faces) == 2 and edge.calc_face_angle(0) < angle
    mesh.to_mesh(made.data)
    mesh.free()


def text(name, words, at, size, paint, facing):
    """Flat letters on a wall. facing turns them around the up axis, in degrees: 0 looks to +z."""
    curve = bpy.data.curves.new(name, 'FONT')
    curve.body, curve.size, curve.align_x, curve.align_y, curve.extrude, curve.resolution_u = words, size, 'CENTER', 'CENTER', 0.002, 3
    lettering = bpy.data.objects.new(name, curve)
    bpy.context.collection.objects.link(lettering)
    lettering.matrix_world = Matrix.Translation(place(*at)) @ Matrix.Rotation(math.radians(facing), 4, 'Z') @ Matrix.Rotation(math.pi / 2, 4, 'X')
    mesh = bmesh.new()
    evaluated = lettering.evaluated_get(bpy.context.evaluated_depsgraph_get())
    mesh.from_mesh(evaluated.to_mesh())
    mesh.transform(lettering.matrix_world)
    bpy.data.objects.remove(lettering)
    return finish(name, mesh, paint)


def join(name, parts):
    bpy.ops.object.select_all(action='DESELECT')
    for part in parts:
        part.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    if len(parts) > 1:
        bpy.ops.object.join()
    parts[0].name = parts[0].data.name = name
    return parts[0]


def export(path, objects):
    bpy.ops.object.select_all(action='DESELECT')
    for one in objects:
        one.select_set(True)
    bpy.ops.export_scene.gltf(filepath=path, use_selection=True, export_format='GLB', export_materials='EXPORT', export_image_format='NONE', export_yup=True, export_apply=True)
