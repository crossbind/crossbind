"""A turned vase, hollow, broken into shards."""
import math

import bmesh
import numpy as np

PROFILE = [  # radius and height of the outside, from the foot up
    (0.045, 0.0), (0.052, 0.006), (0.05, 0.02), (0.066, 0.05), (0.09, 0.09), (0.108, 0.135), (0.114, 0.18), (0.108, 0.222),
    (0.09, 0.262), (0.066, 0.295), (0.048, 0.322), (0.042, 0.345), (0.046, 0.366), (0.06, 0.382),
]
THICK = 0.006
SIDES = 40
SHARDS = 46


def turned():
    """The outside up to the lip and the inside back down, closed at the foot."""
    line = [(0.0, 0.0), *PROFILE, *[(max(radius - THICK, 0.01), max(height, THICK * 1.5)) for radius, height in reversed(PROFILE[1:])], (0.0, THICK * 1.5)]
    mesh = bmesh.new()
    rings = []
    for radius, height in line:
        if radius == 0:
            rings.append([mesh.verts.new((0, height, 0))])
        else:
            rings.append([mesh.verts.new((radius * math.cos(s / SIDES * math.tau), height, radius * math.sin(s / SIDES * math.tau))) for s in range(SIDES)])
    for one, two in zip(rings, rings[1:]):
        for s in range(SIDES):
            n = (s + 1) % SIDES
            corners = [one[0], two[s], two[n]] if len(one) == 1 else [one[s], two[0], one[n]] if len(two) == 1 else [one[s], two[s], two[n], one[n]]
            mesh.faces.new(corners)
    bmesh.ops.recalc_face_normals(mesh, faces=mesh.faces)
    return mesh


def smooth_normals(mesh):
    mesh.normal_update()
    return {vertex.index: vertex.normal.copy() for vertex in mesh.verts}


def islands(mesh):
    seen, found = set(), []
    for face in mesh.faces:
        if face in seen:
            continue
        part, open_faces = [], [face]
        seen.add(face)
        while open_faces:
            now = open_faces.pop()
            part.append(now)
            for edge in now.edges:
                for other in edge.link_faces:
                    if other not in seen:
                        seen.add(other)
                        open_faces.append(other)
        found.append(part)
    return found


def piece_of(faces, inside, material):
    vertices, indices, places = [], [], []
    volume, center = 0.0, np.zeros(3)
    for face in faces:
        corners = [np.array(loop.vert.co) for loop in face.loops]
        places += corners
        for k in range(1, len(corners) - 1):
            part = np.dot(corners[0], np.cross(corners[k], corners[k + 1])) / 6
            volume += part
            center += part * (corners[0] + corners[k] + corners[k + 1]) / 4
    if volume < 1e-8:
        return None
    center /= volume
    for face in faces:
        start, is_inside = len(vertices), face[inside] == 1
        for loop in face.loops:
            place = np.array(loop.vert.co)
            if is_inside:
                normal = np.array(face.normal)
            else:  # round, as the whole vase is
                normal = sum((np.array(f.normal) * f.calc_area() for f in loop.vert.link_faces if f[inside] == 0), np.zeros(3))
                normal = normal / max(np.linalg.norm(normal), 1e-9)
            uv = (math.atan2(place[2], place[0]) / math.tau * 4, place[1] * 4)
            vertices.append((*(place - center), *normal, *uv, 1.0 if is_inside else 0.0))
        indices += [start + k for i in range(1, len(face.loops) - 1) for k in (0, i, i + 1)]
    return {'center': center, 'volume': volume, 'material': material, 'anchored': 1, 'hull': np.unique(np.round(places, 5), axis=0) - center,
            'neighbors': [], 'vertices': vertices, 'indices': indices}


def break_shell(rng, material):
    turn, along = rng.uniform(0, math.tau, SHARDS), rng.uniform(0.0, 0.38, SHARDS)
    reach = np.interp(along, [height for _, height in PROFILE], [radius for radius, _ in PROFILE])
    sites = np.stack([np.cos(turn) * reach, along, np.sin(turn) * reach], axis=1)
    pieces = []
    for i, site in enumerate(sites):
        mesh = turned()
        inside = mesh.faces.layers.int.new('inside')
        for j in np.argsort(np.linalg.norm(sites - site, axis=1))[1:]:
            if not mesh.verts:
                break
            normal = sites[j] - site
            geometry = [*mesh.verts, *mesh.edges, *mesh.faces]
            made = bmesh.ops.bisect_plane(mesh, geom=geometry, dist=1e-7, plane_co=(sites[j] + site) / 2, plane_no=normal, clear_outer=True)
            rim = [part for part in made['geom_cut'] if isinstance(part, bmesh.types.BMEdge) and part.is_valid and part.is_boundary]
            if not rim:
                continue
            filled = bmesh.ops.triangle_fill(mesh, edges=rim, use_beauty=True, normal=normal)
            for part in filled['geom']:
                if isinstance(part, bmesh.types.BMFace):
                    part[inside] = 1
                    if part.normal.dot(normal) < 0:
                        part.normal_flip()
        mesh.normal_update()
        pieces += [piece for piece in (piece_of(part, inside, material) for part in islands(mesh)) if piece]
        mesh.free()
    return pieces
