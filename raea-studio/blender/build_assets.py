"""
The Garden of Noor — Blender 5.3 Master 3D Asset Builder (v2 Refined Architectural Geometry)
1. antique_gold_jhumar.glb  (Graceful curved canopy, slender faceted amber prism core, ogee archlets, ruby cabochons)
2. mughal_doors.glb         (Carved ogee arch jamb, recessed paneled ivory leaves, framed jali, brass rosette & handles)
3. royal_pavilion.glb       (True extruded 9-cusped Mughal ogee arch spandrel with gold architrave, fluted columns, rear arch)
"""

import math
import os
import sys
import bpy
import bmesh


OUT_DIR = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else "."
os.makedirs(OUT_DIR, exist_ok=True)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_pbr_material(name, base_color, metallic=0.0, roughness=0.5, clearcoat=0.0, clearcoat_roughness=0.1, emission=None, emission_strength=0.0):
    mat = bpy.data.materials.new(name=name)
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*base_color, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = clearcoat
        bsdf.inputs["Coat Roughness"].default_value = clearcoat_roughness
    if emission is not None and "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def assign_mat(obj, mat):
    if len(obj.data.materials) == 0:
        obj.data.materials.append(mat)
    else:
        obj.data.materials[0] = mat


def shade_smooth(obj):
    for poly in obj.data.polygons:
        poly.use_smooth = True


def add_lathe(name, profile_rz, segments=32, location=(0, 0, 0), mat=None, parent=None, flute_amp=0.0, flute_count=16):
    mesh = bpy.data.meshes.new(name)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    bm = bmesh.new()

    rings = []
    for r, z in profile_rz:
        if r <= 1e-5:
            rings.append([bm.verts.new((0.0, 0.0, z))])
        else:
            ring = []
            for s in range(segments):
                ang = (2.0 * math.pi * s) / segments
                rr = r
                if flute_amp > 0.0:
                    rr += flute_amp * math.cos(flute_count * ang)
                ring.append(bm.verts.new((rr * math.cos(ang), rr * math.sin(ang), z)))
            rings.append(ring)

    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        if len(r0) == 1 and len(r1) > 1:
            for s in range(segments):
                bm.faces.new((r0[0], r1[s], r1[(s + 1) % segments]))
        elif len(r0) > 1 and len(r1) == 1:
            for s in range(segments):
                bm.faces.new((r0[s], r1[0], r0[(s + 1) % segments]))
        elif len(r0) > 1 and len(r1) > 1:
            for s in range(segments):
                sn = (s + 1) % segments
                bm.faces.new((r0[s], r1[s], r1[sn], r0[sn]))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()
    obj.location = location
    if mat:
        assign_mat(obj, mat)
    shade_smooth(obj)
    if parent:
        obj.parent = parent
    return obj


def add_torus(name, major_r, minor_r, maj_seg=28, min_seg=14, location=(0, 0, 0), rotation=(0, 0, 0), mat=None, parent=None):
    bpy.ops.mesh.primitive_torus_add(
        major_radius=major_r, minor_radius=minor_r,
        major_segments=maj_seg, minor_segments=min_seg,
        location=location, rotation=rotation,
    )
    obj = bpy.context.active_object
    obj.name = name
    if mat:
        assign_mat(obj, mat)
    shade_smooth(obj)
    if parent:
        obj.parent = parent
    return obj


def add_cylinder(name, radius, depth, verts=24, location=(0, 0, 0), rotation=(0, 0, 0), mat=None, parent=None):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=radius, depth=depth, location=location, rotation=rotation)
    obj = bpy.context.active_object
    obj.name = name
    if mat:
        assign_mat(obj, mat)
    shade_smooth(obj)
    if parent:
        obj.parent = parent
    return obj


def add_uv_sphere(name, radius, segs=24, rings=16, location=(0, 0, 0), scale=(1, 1, 1), mat=None, parent=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=segs, ring_count=rings, radius=radius, location=location)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = scale
    if mat:
        assign_mat(obj, mat)
    shade_smooth(obj)
    if parent:
        obj.parent = parent
    return obj


def add_box(name, size=(1, 1, 1), location=(0, 0, 0), rotation=(0, 0, 0), bevel_width=0.0, mat=None, parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=location, rotation=rotation)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bevel_width > 0:
        bev = obj.modifiers.new(name="Bevel", type="BEVEL")
        bev.width = bevel_width
        bev.segments = 2
        bpy.ops.object.modifier_apply(modifier=bev.name)
    if mat:
        assign_mat(obj, mat)
    if parent:
        obj.parent = parent
    return obj


def build_cusped_arch_curve_points(half_w=1.80, spring_z=2.05, apex_z=3.45, cusps=9, pts_per_cusp=8):
    """
    Generate (x, z) points along a symmetrical polylobed Mughal ogee arch from right pier (+half_w)
    over the crown (0, apex_z) to left pier (-half_w).
    """
    pts = []
    total_steps = cusps * pts_per_cusp
    for i in range(total_steps + 1):
        u = i / total_steps  # 0 (right) -> 1 (left)
        ang = u * math.pi    # 0 -> pi
        # Base ogee arch envelope (sharper pointed apex via power curve)
        bx = half_w * math.cos(ang)
        s = math.sin(ang)
        # Ogee inflection near top
        ogee_h = math.pow(s, 0.72) + 0.14 * math.pow(s, 3.0)
        bz = spring_z + (apex_z - spring_z) * min(1.08, ogee_h) / 1.14

        # Polylobed cusps scalloped inward toward center
        cusp_phase = (u * cusps) % 1.0
        scallop = math.sin(cusp_phase * math.pi)  # 0 at cusp tips, 1 in lobe belly
        # Inward normal roughly toward center of arch
        cx, cz = 0.0, spring_z + 0.15
        vx, vz = bx - cx, bz - cz
        vlen = math.hypot(vx, vz) + 1e-6
        inward_depth = 0.085 * scallop
        x = bx - (vx / vlen) * inward_depth
        z = bz - (vz / vlen) * inward_depth
        pts.append((x, z))
    return pts


def add_extruded_arch_spandrel(name, half_w, outer_w, top_z, spring_z, apex_z, depth, cusps=9, mat=None, parent=None):
    """
    Build a true solid marble spandrel block above a polylobed Mughal arch:
    extruded from front (-depth/2) to back (+depth/2) with clean quad bridging.
    """
    arch_pts = build_cusped_arch_curve_points(half_w, spring_z, apex_z, cusps=cusps, pts_per_cusp=7)
    n = len(arch_pts)

    # Map each arch point to a corresponding point on the outer rectangular spandrel perimeter
    # Outer perimeter goes: (+outer_w, spring_z) -> (+outer_w, top_z) -> (0, top_z) -> (-outer_w, top_z) -> (-outer_w, spring_z)
    outer_pts = []
    for i in range(n):
        u = i / (n - 1)
        if u <= 0.18:
            t = u / 0.18
            outer_pts.append((outer_w, spring_z + t * (top_z - spring_z)))
        elif u >= 0.82:
            t = (1.0 - u) / 0.18
            outer_pts.append((-outer_w, spring_z + t * (top_z - spring_z)))
        else:
            t = (u - 0.18) / 0.64  # 0 -> 1 across top edge
            outer_pts.append((outer_w - 2.0 * outer_w * t, top_z))

    mesh = bpy.data.meshes.new(name)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    bm = bmesh.new()

    y0 = -depth * 0.5
    y1 = depth * 0.5
    f_in = [bm.verts.new((x, y0, z)) for (x, z) in arch_pts]
    f_out = [bm.verts.new((x, y0, z)) for (x, z) in outer_pts]
    b_in = [bm.verts.new((x, y1, z)) for (x, z) in arch_pts]
    b_out = [bm.verts.new((x, y1, z)) for (x, z) in outer_pts]

    for i in range(n - 1):
        # Front face
        bm.faces.new((f_in[i], f_in[i + 1], f_out[i + 1], f_out[i]))
        # Back face
        bm.faces.new((b_out[i], b_out[i + 1], b_in[i + 1], b_in[i]))
        # Inner arch soffit
        bm.faces.new((f_in[i], b_in[i], b_in[i + 1], f_in[i + 1]))
        # Outer perimeter
        bm.faces.new((f_out[i], f_out[i + 1], b_out[i + 1], b_out[i]))

    # Bottom spring end caps
    bm.faces.new((f_in[0], f_out[0], b_out[0], b_in[0]))
    bm.faces.new((f_out[-1], f_in[-1], b_in[-1], b_out[-1]))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()

    if mat:
        assign_mat(obj, mat)
    for p in obj.data.polygons:
        p.use_smooth = False
    if parent:
        obj.parent = parent
    return obj


def add_arch_gold_trim(name, half_w, spring_z, apex_z, cusps=9, y_pos=-0.22, thickness=0.022, mat=None, parent=None):
    """Sweep a gold filigree molding ribbon along the exact cusped arch curve."""
    arch_pts = build_cusped_arch_curve_points(half_w, spring_z, apex_z, cusps=cusps, pts_per_cusp=7)
    curve_data = bpy.data.curves.new(name=f"{name}_Curve", type="CURVE")
    curve_data.dimensions = "3D"
    curve_data.bevel_depth = thickness
    curve_data.bevel_resolution = 3
    spline = curve_data.splines.new("POLY")
    spline.points.add(len(arch_pts) - 1)
    for i, (x, z) in enumerate(arch_pts):
        spline.points[i].co = (x, y_pos, z, 1.0)
    obj = bpy.data.objects.new(name, curve_data)
    bpy.context.collection.objects.link(obj)
    if mat:
        assign_mat(obj, mat)
    if parent:
        obj.parent = parent
    return obj


# ==============================================================================
# 1. ANTIQUE GOLD JHUMAR (v2)
# ==============================================================================
def build_jhumar(out_path):
    clear_scene()
    root = bpy.data.objects.new("JhumarRoot", None)
    bpy.context.collection.objects.link(root)

    mat_gold = make_pbr_material("AntiqueGold22K", (0.855, 0.635, 0.235), metallic=1.0, roughness=0.22, clearcoat=0.22, clearcoat_roughness=0.10)
    mat_gold_dark = make_pbr_material("AntiqueGoldChased", (0.610, 0.425, 0.125), metallic=1.0, roughness=0.30, clearcoat=0.12)
    mat_gold_bright = make_pbr_material("GoldHighlight", (0.945, 0.785, 0.420), metallic=1.0, roughness=0.14, clearcoat=0.30)
    mat_pearl = make_pbr_material("IvoryPearl", (0.985, 0.955, 0.935), metallic=0.0, roughness=0.14, clearcoat=0.65, clearcoat_roughness=0.06)
    mat_ruby = make_pbr_material("GarnetRuby", (0.58, 0.05, 0.16), metallic=0.15, roughness=0.10, clearcoat=0.90, clearcoat_roughness=0.04)
    mat_amber_crystal = make_pbr_material("AmberCrystalCore", (0.95, 0.72, 0.28), metallic=0.35, roughness=0.10, clearcoat=0.9, emission=(0.95, 0.68, 0.22), emission_strength=0.65)

    # Ceiling Rose & Interlocking Chain
    add_lathe("CeilingRose", [(0.0, 0.04), (0.06, 0.04), (0.085, 0.018), (0.045, 0.004), (0.02, -0.02), (0.0, -0.02)], segments=32, mat=mat_gold, parent=root)
    add_torus("TopHookRing", 0.032, 0.0065, location=(0, 0, -0.035), rotation=(math.pi / 2, 0, 0), mat=mat_gold_bright, parent=root)

    link_count = 7
    link_pitch = 0.046
    for i in range(link_count):
        z_pos = -0.072 - i * link_pitch
        rot_z = (math.pi / 2) if (i % 2 == 1) else 0.0
        add_torus(f"ChainLink_{i}", 0.028, 0.0055, location=(0, 0, z_pos), rotation=(math.pi / 2, 0, rot_z), mat=mat_gold, parent=root)

    canopy_top = -0.072 - (link_count - 1) * link_pitch - 0.022
    add_torus("CanopyRing", 0.024, 0.006, location=(0, 0, canopy_top), rotation=(math.pi / 2, 0, 0), mat=mat_gold_bright, parent=root)
    add_cylinder("CentralSpineRod", 0.010, 0.72, verts=16, location=(0, 0, canopy_top - 0.34), mat=mat_gold_dark, parent=root)

    # Concave Mughal Dome Canopy (graceful bell flare)
    add_lathe("BellCanopy", [
        (0.0, canopy_top + 0.006),
        (0.024, canopy_top - 0.018),
        (0.045, canopy_top - 0.055),
        (0.095, canopy_top - 0.098),
        (0.165, canopy_top - 0.132),
        (0.195, canopy_top - 0.146),
        (0.175, canopy_top - 0.156),
        (0.042, canopy_top - 0.125),
        (0.0, canopy_top - 0.125),
    ], segments=36, mat=mat_gold, parent=root, flute_amp=0.004, flute_count=16)

    rim_z = canopy_top - 0.152
    add_torus("CanopyRimFiligree", 0.186, 0.0085, maj_seg=36, location=(0, 0, rim_z + 0.004), mat=mat_gold_bright, parent=root)
    for i in range(16):
        ang = (2 * math.pi * i) / 16
        rx, ry = 0.182 * math.cos(ang), 0.182 * math.sin(ang)
        add_torus(f"CanopyJump_{i}", 0.0085, 0.0025, maj_seg=12, min_seg=8, location=(rx, ry, rim_z - 0.006), rotation=(math.pi / 2, 0, ang), mat=mat_gold_dark, parent=root)
        add_uv_sphere(f"CanopyPearl_{i}", 0.0115, segs=12, rings=10, location=(rx, ry, rim_z - 0.020), scale=(0.86, 0.86, 1.25), mat=mat_pearl, parent=root)

    # Collar & Chased Filigree Sphere
    sphere_z = canopy_top - 0.228
    add_lathe("UpperCollar", [
        (0.0, canopy_top - 0.12), (0.032, canopy_top - 0.14), (0.042, canopy_top - 0.165), (0.028, canopy_top - 0.185), (0.0, canopy_top - 0.19)
    ], segments=24, mat=mat_gold_dark, parent=root)

    add_uv_sphere("FiligreeSphere", 0.068, segs=28, rings=18, location=(0, 0, sphere_z), mat=mat_gold, parent=root)
    add_torus("SphereEquatorBand", 0.071, 0.0085, maj_seg=32, location=(0, 0, sphere_z), mat=mat_gold_bright, parent=root)
    for i in range(4):
        add_torus(f"SphereRib_{i}", 0.069, 0.0042, maj_seg=28, min_seg=10, location=(0, 0, sphere_z), rotation=(math.pi / 2, 0, (math.pi * i) / 4), mat=mat_gold_dark, parent=root)

    # Waist & Octagonal Mughal Lantern Pavilion
    waist_z = sphere_z - 0.092
    add_lathe("WaistNeck", [
        (0.0, sphere_z - 0.052), (0.044, sphere_z - 0.068), (0.030, waist_z),
        (0.068, waist_z - 0.032), (0.142, waist_z - 0.085), (0.152, waist_z - 0.102), (0.0, waist_z - 0.102)
    ], segments=8, mat=mat_gold, parent=root)

    cage_top = waist_z - 0.102
    cage_bot = cage_top - 0.24
    cage_mid = (cage_top + cage_bot) * 0.5

    # Faceted slender amber-gold crystal prism inside lantern (replaces bulky white egg!)
    add_lathe("AmberPrismCore", [
        (0.0, cage_top - 0.02),
        (0.034, cage_top - 0.065),
        (0.048, cage_mid),
        (0.034, cage_bot + 0.065),
        (0.0, cage_bot + 0.02),
    ], segments=8, mat=mat_amber_crystal, parent=root)
    # Filigree crown & collar around crystal
    add_torus("PrismCrownRing", 0.048, 0.006, maj_seg=16, location=(0, 0, cage_mid), mat=mat_gold_bright, parent=root)

    add_torus("LanternUpperGallery", 0.146, 0.011, maj_seg=8, min_seg=12, location=(0, 0, cage_top), mat=mat_gold_bright, parent=root)
    add_torus("LanternLowerGallery", 0.132, 0.011, maj_seg=8, min_seg=12, location=(0, 0, cage_bot), mat=mat_gold_bright, parent=root)

    for i in range(8):
        ang = (2 * math.pi * i) / 8 + math.pi / 8
        px, py = 0.138 * math.cos(ang), 0.138 * math.sin(ang)
        add_cylinder(f"LanternPillar_{i}", 0.010, 0.252, verts=12, location=(px, py, cage_mid), mat=mat_gold, parent=root)
        add_uv_sphere(f"PillarRuby_{i}", 0.010, segs=12, rings=8, location=(px * 1.07, py * 1.07, cage_mid), mat=mat_ruby, parent=root)
        # Decorative gold arch brace connecting adjacent pillars at upper gallery
        ang_next = (2 * math.pi * (i + 1)) / 8 + math.pi / 8
        mx = 0.134 * math.cos((ang + ang_next) * 0.5)
        my = 0.134 * math.sin((ang + ang_next) * 0.5)
        add_torus(f"LanternArch_{i}", 0.044, 0.0055, maj_seg=16, min_seg=8, location=(mx, my, cage_top - 0.045), rotation=(math.pi / 2, 0, (ang + ang_next) * 0.5 + math.pi / 2), mat=mat_gold_dark, parent=root)

    add_lathe("LowerBowl", [
        (0.0, cage_bot + 0.01), (0.138, cage_bot), (0.11, cage_bot - 0.045),
        (0.055, cage_bot - 0.085), (0.025, cage_bot - 0.115), (0.0, cage_bot - 0.12)
    ], segments=8, mat=mat_gold, parent=root)

    # 6 Peripheral Pearl Pendants
    arm_z = cage_bot - 0.035
    for i in range(6):
        ang = (2 * math.pi * i) / 6
        arm_r = 0.165
        ax, ay = arm_r * math.cos(ang), arm_r * math.sin(ang)
        add_box(f"DropArm_{i}", size=(0.085, 0.011, 0.011), location=(0.128 * math.cos(ang), 0.128 * math.sin(ang), arm_z), rotation=(0, 0, ang), bevel_width=0.002, mat=mat_gold_dark, parent=root)
        add_torus(f"DropLoop_{i}", 0.015, 0.004, maj_seg=16, min_seg=8, location=(ax, ay, arm_z - 0.014), rotation=(math.pi / 2, 0, ang), mat=mat_gold_bright, parent=root)
        add_cylinder(f"DropPin_{i}", 0.004, 0.062, verts=10, location=(ax, ay, arm_z - 0.046), mat=mat_gold, parent=root)
        add_uv_sphere(f"DropPearl_{i}", 0.021, segs=16, rings=12, location=(ax, ay, arm_z - 0.086), scale=(0.85, 0.85, 1.38), mat=mat_pearl, parent=root)
        add_uv_sphere(f"DropTip_{i}", 0.0065, segs=10, rings=8, location=(ax, ay, arm_z - 0.118), mat=mat_gold_bright, parent=root)

    # Central Finial
    fin_z = cage_bot - 0.125
    add_torus("FinialRing", 0.024, 0.006, location=(0, 0, fin_z), rotation=(math.pi / 2, 0, 0), mat=mat_gold_bright, parent=root)
    add_cylinder("FinialStem", 0.007, 0.078, verts=12, location=(0, 0, fin_z - 0.034), mat=mat_gold, parent=root)
    add_uv_sphere("FinialRuby", 0.020, segs=18, rings=12, location=(0, 0, fin_z - 0.054), scale=(1.0, 1.0, 0.85), mat=mat_ruby, parent=root)
    add_lathe("FinialCup", [(0.0, fin_z - 0.066), (0.032, fin_z - 0.078), (0.036, fin_z - 0.094), (0.0, fin_z - 0.094)], segments=24, mat=mat_gold_bright, parent=root)
    add_uv_sphere("FinialPearl", 0.040, segs=24, rings=16, location=(0, 0, fin_z - 0.142), scale=(0.85, 0.85, 1.45), mat=mat_pearl, parent=root)
    add_uv_sphere("FinialTip", 0.011, segs=14, rings=10, location=(0, 0, fin_z - 0.208), mat=mat_gold_bright, parent=root)

    bpy.ops.export_scene.gltf(filepath=out_path, export_format="GLB", export_yup=True, export_apply=True)
    print(f"Exported {out_path}")


# ==============================================================================
# 2. MUGHAL DOUBLE DOORS (v2 — Framed Palace Portal + Carved Relief Panels)
# ==============================================================================
def build_door_leaf(side_sign, mat_ivory, mat_ivory_recess, mat_gold, mat_gold_dark, parent_empty):
    w = 1.12
    h = 3.16
    t = 0.11
    cx = side_sign * (w * 0.5)

    # Solid core door slab
    add_box(f"LeafSlab_{side_sign}", size=(w - 0.008, t, h), location=(cx, 0, h * 0.5), bevel_width=0.008, mat=mat_ivory, parent=parent_empty)

    # Perimeter gold rails & stiles
    for idx, rz in enumerate([0.07, 0.98, 2.12, h - 0.07]):
        add_box(f"Rail_{side_sign}_{idx}", size=(w - 0.02, t + 0.026, 0.052), location=(cx, 0, rz), bevel_width=0.005, mat=mat_gold, parent=parent_empty)
    for idx, sx in enumerate([side_sign * 0.06, side_sign * (w - 0.06)]):
        add_box(f"Stile_{side_sign}_{idx}", size=(0.065, t + 0.026, h - 0.10), location=(sx, 0, h * 0.5), bevel_width=0.005, mat=mat_gold, parent=parent_empty)

    # Central meeting astragal molding strip on inner edge
    add_cylinder(f"Astragal_{side_sign}", 0.022, h, verts=12, location=(side_sign * (w - 0.008), -t * 0.5 - 0.004, h * 0.5), mat=mat_gold_dark, parent=parent_empty)

    # Lower Panel: Recessed ivory niche + 8-point Khatam star medallion & brass corner studs
    add_box(f"LowerPanel_{side_sign}", size=(0.80, t + 0.014, 0.72), location=(cx, 0, 0.525), bevel_width=0.006, mat=mat_ivory_recess, parent=parent_empty)
    add_box(f"LowerBorder_{side_sign}", size=(0.74, t + 0.020, 0.66), location=(cx, 0, 0.525), bevel_width=0.005, mat=mat_ivory, parent=parent_empty)
    add_box(f"LowerStarA_{side_sign}", size=(0.32, t + 0.032, 0.32), location=(cx, 0, 0.525), bevel_width=0.004, mat=mat_gold, parent=parent_empty)
    add_box(f"LowerStarB_{side_sign}", size=(0.32, t + 0.032, 0.32), location=(cx, 0, 0.525), rotation=(0, math.pi / 4, 0), bevel_width=0.004, mat=mat_gold_dark, parent=parent_empty)
    add_uv_sphere(f"LowerBoss_{side_sign}", 0.052, segs=20, rings=12, location=(cx, -t * 0.5 - 0.016, 0.525), scale=(1, 0.42, 1), mat=mat_gold, parent=parent_empty)
    for dx in (-0.31, 0.31):
        for dz in (-0.27, 0.27):
            add_uv_sphere(f"Stud_{side_sign}_{dx}_{dz}", 0.020, segs=12, rings=8, location=(cx + dx, -t * 0.5 - 0.012, 0.525 + dz), scale=(1, 0.45, 1), mat=mat_gold_dark, parent=parent_empty)

    # Middle Panel: Recessed Mughal pointed arch frame + geometric lattice strictly contained inside frame
    add_box(f"MidRecess_{side_sign}", size=(0.80, t + 0.012, 0.92), location=(cx, 0, 1.55), bevel_width=0.006, mat=mat_ivory_recess, parent=parent_empty)
    add_box(f"MidInnerFrame_{side_sign}", size=(0.68, t + 0.020, 0.80), location=(cx, 0, 1.55), bevel_width=0.004, mat=mat_ivory, parent=parent_empty)
    for step in [-0.21, -0.07, 0.07, 0.21]:
        add_box(f"MidBarV_{side_sign}_{step:.2f}", size=(0.018, t + 0.028, 0.70), location=(cx + step, 0, 1.55), mat=mat_gold_dark, parent=parent_empty)
    for step in [-0.24, -0.08, 0.08, 0.24]:
        add_box(f"MidBarH_{side_sign}_{step:.2f}", size=(0.60, t + 0.028, 0.018), location=(cx, 0, 1.55 + step), mat=mat_gold_dark, parent=parent_empty)

    # Upper Panel: Framed Mughal geometric jali diamond grid (cleanly bounded!)
    add_box(f"UpperRecess_{side_sign}", size=(0.80, t + 0.012, 0.80), location=(cx, 0, 2.60), bevel_width=0.006, mat=mat_ivory_recess, parent=parent_empty)
    add_box(f"UpperBorderTop_{side_sign}", size=(0.82, t + 0.028, 0.038), location=(cx, 0, 2.98), mat=mat_gold, parent=parent_empty)
    add_box(f"UpperBorderBot_{side_sign}", size=(0.82, t + 0.028, 0.038), location=(cx, 0, 2.22), mat=mat_gold, parent=parent_empty)
    add_box(f"UpperBorderL_{side_sign}", size=(0.038, t + 0.028, 0.80), location=(cx - 0.39, 0, 2.60), mat=mat_gold, parent=parent_empty)
    add_box(f"UpperBorderR_{side_sign}", size=(0.038, t + 0.028, 0.80), location=(cx + 0.39, 0, 2.60), mat=mat_gold, parent=parent_empty)
    # 5x5 star diamond bars clipped cleanly inside 0.74 x 0.74 inner square
    for k in range(-2, 3):
        len_bar = max(0.24, 0.74 - abs(k) * 0.16)
        add_box(f"JaliA_{side_sign}_{k}", size=(0.018, t + 0.026, len_bar), location=(cx + k * 0.085, 0, 2.60 + k * 0.085 * 0.0), rotation=(0, math.pi / 4, 0), mat=mat_gold, parent=parent_empty)
        add_box(f"JaliB_{side_sign}_{k}", size=(0.018, t + 0.026, len_bar), location=(cx + k * 0.085, 0, 2.60), rotation=(0, -math.pi / 4, 0), mat=mat_gold, parent=parent_empty)

    # Outer Hinge Pins (X = 0 in leaf space)
    for hz in [0.42, 1.58, 2.74]:
        add_cylinder(f"HingePin_{side_sign}_{hz:.2f}", 0.024, 0.18, verts=16, location=(0, -t * 0.5 - 0.005, hz), mat=mat_gold_dark, parent=parent_empty)

    # Sculpted Mughal Drop-Ring Handles
    hx = side_sign * (w - 0.16)
    hy = -t * 0.5 - 0.022
    hz = 1.24
    add_uv_sphere(f"HandleBackplate_{side_sign}", 0.068, segs=20, rings=12, location=(hx, hy, hz), scale=(0.85, 0.35, 1.38), mat=mat_gold, parent=parent_empty)
    add_torus(f"HandleRing_{side_sign}", 0.060, 0.012, maj_seg=24, min_seg=12, location=(hx, hy - 0.032, hz - 0.054), rotation=(math.pi * 0.42, 0, 0), mat=mat_gold, parent=parent_empty)
    add_uv_sphere(f"HandleKnob_{side_sign}", 0.022, segs=14, rings=10, location=(hx, hy - 0.024, hz + 0.015), mat=mat_gold_dark, parent=parent_empty)


def build_mughal_doors(out_path):
    clear_scene()
    root = bpy.data.objects.new("MughalDoorsRoot", None)
    bpy.context.collection.objects.link(root)

    mat_ivory = make_pbr_material("CarvedIvoryMarble", (0.972, 0.946, 0.928), metallic=0.0, roughness=0.40, clearcoat=0.14)
    mat_ivory_recess = make_pbr_material("IvoryRecess", (0.925, 0.885, 0.860), metallic=0.0, roughness=0.52)
    mat_jamb = make_pbr_material("AlabasterStone", (0.955, 0.922, 0.900), metallic=0.0, roughness=0.46)
    mat_gold = make_pbr_material("DoorAntiqueGold", (0.855, 0.635, 0.235), metallic=1.0, roughness=0.22, clearcoat=0.20)
    mat_gold_dark = make_pbr_material("DoorGoldShadow", (0.610, 0.425, 0.125), metallic=1.0, roughness=0.32)

    frame_group = bpy.data.objects.new("DoorFrame", None)
    bpy.context.collection.objects.link(frame_group)
    frame_group.parent = root

    add_box("ThresholdStep", size=(4.4, 1.2, 0.14), location=(0, 0, -0.07), bevel_width=0.015, mat=mat_jamb, parent=frame_group)
    # Flanking carved jamb piers
    add_box("JambLeft", size=(0.75, 0.44, 3.20), location=(-1.49, 0, 1.60), bevel_width=0.015, mat=mat_jamb, parent=frame_group)
    add_box("JambRight", size=(0.75, 0.44, 3.20), location=(1.49, 0, 1.60), bevel_width=0.015, mat=mat_jamb, parent=frame_group)
    # Gold jamb trim pilasters
    add_box("JambTrimL", size=(0.045, 0.46, 3.20), location=(-1.13, 0, 1.60), mat=mat_gold, parent=frame_group)
    add_box("JambTrimR", size=(0.045, 0.46, 3.20), location=(1.13, 0, 1.60), mat=mat_gold, parent=frame_group)

    # Carved Polylobed Arch Spandrel crowning the doorway!
    add_extruded_arch_spandrel("DoorArchSpandrel", half_w=1.12, outer_w=1.86, top_z=4.28, spring_z=3.14, apex_z=3.92, depth=0.44, cusps=7, mat=mat_jamb, parent=frame_group)
    add_arch_gold_trim("DoorArchGoldTrim", half_w=1.12, spring_z=3.14, apex_z=3.92, cusps=7, y_pos=-0.22, thickness=0.022, mat=mat_gold, parent=frame_group)
    add_box("DoorCorniceCap", size=(3.88, 0.52, 0.10), location=(0, 0, 4.33), bevel_width=0.015, mat=mat_jamb, parent=frame_group)
    add_box("DoorCorniceGold", size=(3.90, 0.54, 0.035), location=(0, 0, 4.26), mat=mat_gold, parent=frame_group)

    # Carved Transom Jali Screen filling the cusped arch tympanum above the door lintel (lets golden rays shine through!)
    add_box("TransomLintel", size=(2.28, 0.22, 0.075), location=(0, 0, 3.16), bevel_width=0.008, mat=mat_gold, parent=frame_group)
    for ang_deg in range(-65, 70, 22):
        rad = math.radians(ang_deg)
        ray_len = 0.68 if abs(ang_deg) < 40 else 0.50
        add_box(
            f"TransomRay_{ang_deg}",
            size=(0.024, 0.05, ray_len),
            location=(math.sin(rad) * ray_len * 0.42, 0, 3.18 + math.cos(rad) * ray_len * 0.42),
            rotation=(0, -rad, 0),
            mat=mat_gold,
            parent=frame_group,
        )
    add_torus("TransomSunRing", 0.24, 0.018, maj_seg=24, min_seg=10, location=(0, 0, 3.22), rotation=(math.pi / 2, 0, 0), mat=mat_gold_dark, parent=frame_group)
    add_uv_sphere("TransomBoss", 0.065, segs=18, rings=12, location=(0, 0, 3.22), scale=(1.0, 0.45, 1.0), mat=mat_gold, parent=frame_group)

    # Outer Hinge Pivots: Left at X = -1.12m, Right at X = +1.12m
    left_pivot = bpy.data.objects.new("DoorLeftPivot", None)
    left_pivot.location = (-1.12, 0, 0)
    bpy.context.collection.objects.link(left_pivot)
    left_pivot.parent = root
    build_door_leaf(+1, mat_ivory, mat_ivory_recess, mat_gold, mat_gold_dark, left_pivot)

    right_pivot = bpy.data.objects.new("DoorRightPivot", None)
    right_pivot.location = (1.12, 0, 0)
    bpy.context.collection.objects.link(right_pivot)
    right_pivot.parent = root
    build_door_leaf(-1, mat_ivory, mat_ivory_recess, mat_gold, mat_gold_dark, right_pivot)

    bpy.ops.export_scene.gltf(filepath=out_path, export_format="GLB", export_yup=True, export_apply=True)
    print(f"Exported {out_path}")

    # Also export split parts at origin for RAEA <Entity> hinge animation
    out_dir = os.path.dirname(out_path)
    for part_name, fname, reset_loc in [
        ("DoorFrame", "door_frame.glb", False),
        ("DoorLeftPivot", "door_leaf_left.glb", True),
        ("DoorRightPivot", "door_leaf_right.glb", True),
    ]:
        bpy.ops.object.select_all(action="DESELECT")
        pivot_obj = bpy.data.objects[part_name]
        saved_loc = pivot_obj.location.copy()
        if reset_loc:
            pivot_obj.location = (0, 0, 0)
        pivot_obj.select_set(True)
        for child in pivot_obj.children_recursive:
            child.select_set(True)
        bpy.ops.export_scene.gltf(
            filepath=os.path.join(out_dir, fname),
            export_format="GLB",
            export_yup=True,
            export_apply=True,
            use_selection=True,
        )
        if reset_loc:
            pivot_obj.location = saved_loc


# ==============================================================================
# 3. ROYAL MUGHAL PAVILION (v2 — True Sculpted Polylobed Ogee Arch & Fluted Columns)
# ==============================================================================
def build_pavilion(out_path):
    clear_scene()
    root = bpy.data.objects.new("RoyalPavilionRoot", None)
    bpy.context.collection.objects.link(root)

    mat_marble = make_pbr_material("MakranaMarble", (0.980, 0.955, 0.940), metallic=0.0, roughness=0.34, clearcoat=0.22, clearcoat_roughness=0.14)
    mat_floor = make_pbr_material("CourtyardFloor", (0.962, 0.928, 0.905), metallic=0.0, roughness=0.26, clearcoat=0.34, clearcoat_roughness=0.12)
    mat_gold = make_pbr_material("PavilionGoldInlay", (0.855, 0.635, 0.235), metallic=1.0, roughness=0.20, clearcoat=0.22)

    # Expansive Courtyard Floor + Gold Inlay Border
    add_box("CourtyardFloor", size=(14.0, 16.0, 0.20), location=(0, 1.5, -0.10), bevel_width=0.015, mat=mat_floor, parent=root)
    add_box("FloorInlayFront", size=(4.6, 0.055, 0.008), location=(0, -1.2, 0.004), mat=mat_gold, parent=root)
    add_box("FloorInlayMid", size=(4.6, 0.055, 0.008), location=(0, 2.6, 0.004), mat=mat_gold, parent=root)

    # Fluted Columns (front pavilion pair + rear sanctuary pair)
    col_positions = [(-2.12, 0.0), (2.12, 0.0), (-2.12, 4.2), (2.12, 4.2)]
    for idx, (cx, cy) in enumerate(col_positions):
        add_lathe(f"ColBase_{idx}", [
            (0.0, 0.0), (0.34, 0.0), (0.34, 0.12), (0.28, 0.20), (0.22, 0.30), (0.185, 0.36), (0.0, 0.36)
        ], segments=24, location=(cx, cy, 0), mat=mat_marble, parent=root)
        add_torus(f"ColBaseGold_{idx}", 0.195, 0.016, location=(cx, cy, 0.36), mat=mat_gold, parent=root)
        # Fluted Mughal column shaft (16 subtle concave flutes)
        add_lathe(f"ColShaft_{idx}", [
            (0.0, 0.36), (0.185, 0.36), (0.175, 1.5), (0.162, 2.22), (0.0, 2.22)
        ], segments=32, location=(cx, cy, 0), mat=mat_marble, parent=root, flute_amp=0.008, flute_count=16)
        add_torus(f"ColNeckGold_{idx}", 0.175, 0.016, location=(cx, cy, 2.23), mat=mat_gold, parent=root)
        # Clean flared capital terminating neatly at Z=2.55 under the arch spandrel!
        add_lathe(f"ColCapital_{idx}", [
            (0.0, 2.23), (0.175, 2.23), (0.23, 2.36), (0.29, 2.48), (0.30, 2.55), (0.0, 2.55)
        ], segments=16, location=(cx, cy, 0), mat=mat_marble, parent=root)
        add_box(f"ColAbacus_{idx}", size=(0.64, 0.52, 0.09), location=(cx, cy, 2.58), bevel_width=0.01, mat=mat_marble, parent=root)

    # Front Proscenium: True Sculpted 9-Cusped Polylobed Ogee Arch starting seamlessly on column abacus!
    add_extruded_arch_spandrel("FrontArchSpandrel", half_w=1.88, outer_w=2.65, top_z=4.22, spring_z=2.60, apex_z=3.86, depth=0.46, cusps=9, mat=mat_marble, parent=root)
    add_arch_gold_trim("FrontArchGoldTrim", half_w=1.88, spring_z=2.60, apex_z=3.86, cusps=9, y_pos=-0.23, thickness=0.026, mat=mat_gold, parent=root)
    add_arch_gold_trim("FrontArchGoldTrimBack", half_w=1.88, spring_z=2.60, apex_z=3.86, cusps=9, y_pos=0.23, thickness=0.026, mat=mat_gold, parent=root)

    # Cornice & Gold Finial Bands across top of pavilion
    add_box("CorniceTop", size=(5.50, 0.56, 0.14), location=(0, 0, 4.29), bevel_width=0.018, mat=mat_marble, parent=root)
    add_box("CorniceGoldUpper", size=(5.54, 0.58, 0.045), location=(0, 0, 4.18), mat=mat_gold, parent=root)
    add_box("CorniceGoldLower", size=(5.34, 0.50, 0.035), location=(0, 0, 3.98), mat=mat_gold, parent=root)

    # Rear Sanctuary Colonnade Arch (mirroring the front arch at Y = 4.2m)
    add_extruded_arch_spandrel("RearArchSpandrel", half_w=1.88, outer_w=2.65, top_z=4.22, spring_z=2.60, apex_z=3.86, depth=0.42, cusps=7, mat=mat_marble, parent=root)
    bpy.data.objects["RearArchSpandrel"].location = (0, 4.2, 0)
    add_arch_gold_trim("RearArchGoldTrim", half_w=1.88, spring_z=2.60, apex_z=3.86, cusps=7, y_pos=3.99, thickness=0.022, mat=mat_gold, parent=root)

    # Side gallery arcade beams connecting front and rear columns
    add_box("SideBeamL", size=(0.44, 4.4, 0.55), location=(-2.12, 2.1, 3.35), bevel_width=0.015, mat=mat_marble, parent=root)
    add_box("SideBeamR", size=(0.44, 4.4, 0.55), location=(2.12, 2.1, 3.35), bevel_width=0.015, mat=mat_marble, parent=root)

    bpy.ops.export_scene.gltf(filepath=out_path, export_format="GLB", export_yup=True, export_apply=True)
    print(f"Exported {out_path}")


if __name__ == "__main__":
    build_jhumar(os.path.join(OUT_DIR, "antique_gold_jhumar.glb"))
    build_mughal_doors(os.path.join(OUT_DIR, "mughal_doors.glb"))
    build_pavilion(os.path.join(OUT_DIR, "royal_pavilion.glb"))
