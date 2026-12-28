"""Breaks a wall, a pane, a pillar and a vase into pieces that fit together, and writes them as assets/<name>.tfs.

blender --background --factory-startup --python art/fracture.py
"""
import os
import struct
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from shell import break_shell  # noqa: E402

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets')
CONCRETE, GLASS, CERAMIC = 0, 1, 2
EPS = 1e-9


def noise(points, seed):
    """Smooth noise from -1 to 1 at each point, the same for the same place."""
    base = np.floor(points).astype(np.int64)
    part = points - base
    part = part * part * (3 - 2 * part)
    total = np.zeros(len(points))
    for corner in np.ndindex(2, 2, 2):
        at = base + corner
        mixed = (at[:, 0] * 374761393 + at[:, 1] * 668265263 + at[:, 2] * 2147483647 + seed * 1274126177) & 0xffffffff
        mixed = ((mixed ^ (mixed >> 13)) * 1274126177) & 0xffffffff
        value = ((mixed ^ (mixed >> 16)) & 0xffff) / 32767.5 - 1
        weight = np.prod(np.where(np.array(corner) == 1, part, 1 - part), axis=1)
        total += value * weight
    return total


def box_faces(low, high):
    """The six faces of a box, counter-clockwise from outside. Each has the neighbor behind it: -1 for the outside."""
    x0, y0, z0 = low
    x1, y1, z1 = high
    quads = [
        [(x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)], [(x1, y0, z0), (x0, y0, z0), (x0, y1, z0), (x1, y1, z0)],
        [(x1, y0, z1), (x1, y0, z0), (x1, y1, z0), (x1, y1, z1)], [(x0, y0, z0), (x0, y0, z1), (x0, y1, z1), (x0, y1, z0)],
        [(x0, y1, z1), (x1, y1, z1), (x1, y1, z0), (x0, y1, z0)], [(x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1)],
    ]
    return [(np.array(quad, float), -1) for quad in quads]


def cut(faces, middle, normal, neighbor):
    """What is left of a convex solid behind a plane, closed with a face that looks at the neighbor."""
    kept, rim = [], []
    for corners, behind in faces:
        side = (corners - middle) @ normal
        if (side <= EPS).all():
            kept.append((corners, behind))
            continue
        if (side > -EPS).all():
            continue
        points = []
        for i in range(len(corners)):
            j = (i + 1) % len(corners)
            if side[i] <= 0:
                points.append(corners[i])
            if (side[i] <= 0) != (side[j] <= 0):
                crossing = corners[i] + (corners[j] - corners[i]) * (side[i] / (side[i] - side[j]))
                points.append(crossing)
                rim.append(crossing)
        if len(points) >= 3:
            kept.append((np.array(points), behind))
    if len(rim) >= 3:
        rim = np.array(rim)
        center = rim.mean(axis=0)
        across = np.cross(normal, [1, 0, 0] if abs(normal[0]) < 0.9 else [0, 1, 0])
        across /= np.linalg.norm(across)
        up = np.cross(normal, across)
        around = rim[np.argsort(np.arctan2((rim - center) @ up, (rim - center) @ across))]
        apart = np.linalg.norm(around - np.roll(around, 1, axis=0), axis=1) > 1e-7
        if apart.sum() >= 3:
            kept.append((around[apart], neighbor))
    return kept


def cells(sites, low, high):
    for i, site in enumerate(sites):
        faces = box_faces(low, high)
        distances = np.linalg.norm(sites - site, axis=1)
        for j in np.argsort(distances)[1:]:
            reach = max(np.linalg.norm(corners - site, axis=1).max() for corners, _ in faces)
            if distances[j] / 2 > reach:
                break
            faces = cut(faces, (sites[j] + site) / 2, (sites[j] - site) / distances[j], int(j))
        yield i, faces


def mass_center(faces):
    volume, center = 0.0, np.zeros(3)
    for corners, _ in faces:
        for k in range(1, len(corners) - 1):
            part = np.dot(corners[0], np.cross(corners[k], corners[k + 1])) / 6
            volume += part
            center += part * (corners[0] + corners[k] + corners[k + 1]) / 4
    return volume, center / volume


def subdivide(triangles, longest):
    """Splits every edge longer than the limit in its middle, so that two faces that share an edge still share it."""
    for _ in range(4):
        out, changed = [], False
        for a, b, c in triangles:
            long = [np.linalg.norm(a - b) > longest, np.linalg.norm(b - c) > longest, np.linalg.norm(c - a) > longest]
            if not any(long):
                out.append((a, b, c))
                continue
            changed = True
            ab, bc, ca = (a + b) / 2, (b + c) / 2, (c + a) / 2
            if all(long):
                out += [(a, ab, ca), (ab, b, bc), (ca, bc, c), (ab, bc, ca)]
            elif sum(long) == 2:
                while long[0]:  # turn it until the short edge is ab
                    a, b, c, ab, bc, ca, long = b, c, a, bc, ca, ab, [long[1], long[2], long[0]]
                out += [(a, b, bc), (a, bc, ca), (ca, bc, c)]
            else:
                while not long[0]:
                    a, b, c, ab, bc, ca, long = b, c, a, bc, ca, ab, [long[1], long[2], long[0]]
                out += [(a, ab, c), (ab, b, c)]
        triangles = out
        if not changed:
            break
    return triangles


def roughen(points, low, high, size):
    """Moves each point with a field of its place, and never off a face of the box: broken faces get rough and still fit."""
    field = np.stack([noise(points * 9 + 31 * axis, axis) + 0.5 * noise(points * 23 + 17 * axis, axis + 5) for axis in range(3)], axis=1) * size
    for axis in range(3):
        depth = np.minimum(points[:, axis] - low[axis], high[axis] - points[:, axis])
        field[:, axis] *= np.clip(depth / 0.03, 0, 1)
    return points + field


def planar_uv(points, normal):
    axis = int(np.argmax(np.abs(normal)))
    return points[:, [2, 1]] if axis == 0 else points[:, [0, 2]] if axis == 1 else points[:, [0, 1]]


def mesh_of(faces, center, low, high, longest, rough):
    vertices, indices = [], []
    for corners, behind in faces:
        normal = np.cross(corners[1] - corners[0], corners[2] - corners[0])
        for k in range(2, len(corners) - 1):
            normal += np.cross(corners[k] - corners[0], corners[k + 1] - corners[0])
        normal /= np.linalg.norm(normal)
        middle = corners.mean(axis=0)
        triangles = [(corners[k], corners[(k + 1) % len(corners)], middle) for k in range(len(corners))] if longest else \
            [(corners[0], corners[k], corners[k + 1]) for k in range(1, len(corners) - 1)]
        if longest:
            triangles = subdivide(triangles, longest)
        flat = np.array(triangles).reshape(-1, 3)
        places, index = np.unique(np.round(flat, 6), axis=0, return_inverse=True)
        index = index.reshape(-1, 3)
        moved = roughen(places, low, high, rough) if rough else places
        if behind < 0:
            normals = np.repeat(normal[None], len(moved), axis=0)
        else:
            of_face = np.cross(moved[index[:, 1]] - moved[index[:, 0]], moved[index[:, 2]] - moved[index[:, 0]])
            normals = np.zeros_like(moved)
            for corner in range(3):
                np.add.at(normals, index[:, corner], of_face)
            normals /= np.maximum(np.linalg.norm(normals, axis=1, keepdims=True), 1e-12)
        start = len(vertices)
        uv = planar_uv(moved, normal)
        vertices += [(*(p - center), *n, *t, 0.0 if behind < 0 else 1.0) for p, n, t in zip(moved, normals, uv)]
        indices += (index + start).ravel().tolist()
    return vertices, indices


def write(name, pieces):
    """pieces: dicts of center, volume, material, anchored, hull, neighbors, vertices and indices."""
    heads, hull, neighbors, vertices, indices = [], [], [], [], []
    for number, piece in enumerate(pieces):
        heads.append(struct.pack('<4fII4I', *piece['center'], piece['volume'], piece['material'], piece['anchored'],
                                 len(hull), len(piece['hull']), len(neighbors), len(piece['neighbors'])))
        hull += [struct.pack('<3f', *point) for point in piece['hull']]
        neighbors += piece['neighbors']
        base = len(vertices)
        vertices += [struct.pack('<8fIf', *vertex[:8], number, vertex[8]) for vertex in piece['vertices']]
        indices += [index + base for index in piece['indices']]
    with open(os.path.join(OUT, f'{name}.tfs'), 'wb') as file:
        file.write(struct.pack('<6I', 0x31534654, len(pieces), len(hull), len(neighbors), len(vertices), len(indices)))
        for part in (heads, hull):
            file.write(b''.join(part))
        file.write(np.array(neighbors, '<u4').tobytes())
        file.write(b''.join(vertices))
        file.write(np.array(indices, '<u4').tobytes())
    print(f'{name}: {len(pieces)} pieces, {len(vertices)} vertices, {len(indices) // 3} triangles, volume {sum(p["volume"] for p in pieces):.4f} m3')


def solid(name, low, high, sites, material, holds, longest=0.0, rough=0.0):
    low, high = np.array(low, float), np.array(high, float)
    pieces = []
    for _, faces in cells(sites, low, high):
        volume, center = mass_center(faces)
        corners = np.concatenate([face for face, _ in faces])
        vertices, indices = mesh_of(faces, center, low, high, longest, rough)
        pieces.append({
            'center': center, 'volume': volume, 'material': material, 'anchored': int(holds(corners, low, high)),
            'hull': np.unique(np.round(corners, 5), axis=0) - center, 'neighbors': [behind for _, behind in faces if behind >= 0],
            'vertices': vertices, 'indices': indices,
        })
    whole = np.prod(high - low)
    assert abs(sum(p['volume'] for p in pieces) - whole) < 1e-6 * max(1, whole), name
    write(name, pieces)


def main():
    rng = np.random.default_rng(7)
    at = lambda axis, end: lambda corners, low, high: (corners[:, axis] < low[axis] + 1e-6).any() if end < 0 else (corners[:, axis] > high[axis] - 1e-6).any()
    any_of = lambda *tests: lambda *given: any(test(*given) for test in tests)

    # Finer around the middle, where the charge sits.
    low, high = np.array([-2.2, 0, -0.11]), np.array([2.2, 2.8, 0.11])
    near = np.stack([rng.normal(0, 0.55, 190), rng.normal(1.35, 0.5, 190), rng.uniform(-0.11, 0.11, 190)], axis=1)
    wide = rng.uniform(low, high, (260, 3))
    sites = np.concatenate([near, wide])
    sites = sites[((sites > low) & (sites < high)).all(axis=1)]
    solid('wall', low, high, sites, CONCRETE, any_of(at(1, -1), at(1, 1), at(0, -1), at(0, 1)), longest=0.085, rough=0.016)

    low, high = np.array([-0.23, 0, -0.23]), np.array([0.23, 3.2, 0.23])
    solid('pillar', low, high, rng.uniform(low, high, (110, 3)), CONCRETE, any_of(at(1, -1), at(1, 1)), longest=0.085, rough=0.014)

    # Rings of shards around the middle.
    low, high = np.array([-0.8, 0, -0.006]), np.array([0.8, 2.2, 0.006])
    rings = []
    for ring, radius in enumerate([0.05, 0.14, 0.27, 0.45, 0.7, 1.0]):
        count = [5, 12, 18, 24, 30, 34][ring]
        turn = np.arange(count) / count * 2 * np.pi + rng.uniform(-0.08, 0.08, count)
        reach = radius * rng.uniform(0.86, 1.14, count)
        rings.append(np.stack([np.cos(turn) * reach, 1.1 + np.sin(turn) * reach, rng.uniform(-0.0005, 0.0005, count)], axis=1))
    sites = np.concatenate(rings)
    sites = sites[((sites > low) & (sites < high)).all(axis=1)]
    solid('pane', low, high, sites, GLASS, any_of(at(1, -1), at(1, 1), at(0, -1), at(0, 1)))

    write('vase', break_shell(rng, CERAMIC))


main()
