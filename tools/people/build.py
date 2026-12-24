# Builds realistic, rigged Mumbai people from the CC0 MakeHuman base mesh (MPFB2) and exports one GLB.
import sys, os, math, json
import bpy, bmesh
from mathutils import Vector, Matrix, Euler
exec(open('/home/claude/humans/boot.py').read())
import bpy

OUT = sys.argv[sys.argv.index('--')+1] if '--' in sys.argv else '/home/claude/humans/people-hd.glb'
ONLY = sys.argv[sys.argv.index('--')+2] if '--' in sys.argv and len(sys.argv) > sys.argv.index('--')+2 else None
DECIMATE = float(os.environ.get('DECIMATE', '0.28'))

# name, gender, age, weight, muscle, height, (african, asian, caucasian), outfit, hair, extras
PEOPLE = [
 ('M1', 1.0, .50, .50, .55, .50, (.22, .30, .48), 'halfshirt', 'short', {}),
 ('M2', 1.0, .44, .38, .52, .62, (.30, .28, .42), 'fullshirt', 'short', {}),
 ('M3', 1.0, .70, .72, .45, .46, (.20, .35, .45), 'halfshirt', 'short', {}),
 ('M4', 1.0, .88, .50, .38, .42, (.25, .30, .45), 'kurta_m', 'short', {}),
 ('F1', 0.0, .48, .48, .45, .48, (.20, .30, .50), 'kurta', 'bun', {}),
 ('F2', 0.0, .42, .40, .48, .55, (.18, .32, .50), 'tshirt', 'pony', {}),
 ('F3', 0.0, .68, .66, .40, .44, (.25, .30, .45), 'kurta', 'bun', {}),
 ('F4', 0.0, .86, .55, .35, .40, (.25, .32, .43), 'kurta', 'bun', {}),
]

def clean():
    for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
    for m in list(bpy.data.meshes): bpy.data.meshes.remove(m)
    for m in list(bpy.data.materials): bpy.data.materials.remove(m)
    for a in list(bpy.data.armatures): bpy.data.armatures.remove(a)

def mat(name, rgb, rough=.6):
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.diffuse_color = (*rgb, 1); m.roughness = rough
    return m

def activate(o):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o

def group_verts(o, gname):
    g = o.vertex_groups.get(gname)
    if not g: return set()
    gi = g.index
    return {v.index for v in o.data.vertices if any(e.group == gi and e.weight > .5 for e in v.groups)}

def keep_faces(o, pred):
    """Delete every face for which pred(poly) is False, plus loose verts."""
    me = o.data; bm = bmesh.new(); bm.from_mesh(me); bm.faces.ensure_lookup_table()
    drop = [f for f in bm.faces if not pred(me.polygons[f.index])]
    bmesh.ops.delete(bm, geom=drop, context='FACES')
    loose = [v for v in bm.verts if not v.link_faces]
    bmesh.ops.delete(bm, geom=loose, context='VERTS')
    bm.to_mesh(me); bm.free(); me.update()

def inflate(o, amount, fn=None):
    me = o.data; me.update()
    bm = bmesh.new(); bm.from_mesh(me); bm.normal_update()
    for v in bm.verts:
        a = amount if fn is None else fn(v.co, amount)
        v.co += v.normal * a
    bm.to_mesh(me); bm.free(); me.update()

BONES=set()
def dominant_bones(o):
    names = {g.index: g.name for g in o.vertex_groups}
    dom = {}
    for v in o.data.vertices:
        best, bw = None, 0
        for e in v.groups:
            n = names[e.group]
            if e.weight > bw and n in BONES:
                best, bw = n, e.weight
        dom[v.index] = best
    return dom

def build(spec):
    name, gender, age, weight, muscle, height, (af, asn, cau), outfit, hair, extra = spec
    clean()
    h = HumanService.create_human()
    for k, v in (('gender', gender), ('age', age), ('weight', weight), ('muscle', muscle), ('height', height),
                 ('african', af), ('asian', asn), ('caucasian', cau), ('proportions', .6)):
        HOP.set_value(k, v, entity_reference=h)
    TargetService.reapply_macro_details(h)
    activate(h)
    if h.data.shape_keys:
        h.shape_key_add(name='baked', from_mix=True)
        for kb in list(h.data.shape_keys.key_blocks):
            if kb.name != 'baked': h.shape_key_remove(kb)
        h.shape_key_remove(h.data.shape_keys.key_blocks['baked'])
    rig = HumanService.add_builtin_rig(h, 'game_engine')
    rig.name = 'Person_' + name; rig.data.name = rig.name
    # Natural standing pose: arms down along the body, fingers relaxed. Bake it as the rest pose.
    activate(rig); bpy.ops.object.mode_set(mode='POSE')
    pb = rig.pose.bones
    def point(pbone, want):
        bpy.context.view_layer.update()
        wa = (rig.matrix_world.to_3x3().inverted() @ want).normalized()
        q = (pbone.tail - pbone.head).normalized().rotation_difference(wa)
        M = Matrix.Translation(pbone.matrix.to_translation()) @ q.to_matrix().to_4x4() @ Matrix.Translation(-pbone.matrix.to_translation())
        pbone.matrix = M @ pbone.matrix
        bpy.context.view_layer.update()
    for side, s in (('l', 1), ('r', -1)):
        # upper arm hangs ~8 deg out from the body; forearm a touch forward with a relaxed elbow
        point(pb['upperarm_' + side], Vector((s * math.sin(math.radians(8)), .02, -1)))
        point(pb['lowerarm_' + side], Vector((s * math.sin(math.radians(5)), -.16, -1)))
        point(pb['hand_' + side], Vector((s * .02, -.08, -1)))
        for f in ('index', 'middle', 'ring', 'pinky'):
            for j, ang in (('01', 12), ('02', 18), ('03', 12)):
                b = pb[f'{f}_{j}_{side}']; b.rotation_mode = 'XYZ'; b.rotation_euler = Euler((math.radians(ang), 0, 0))
        bpy.context.view_layer.update()
    bpy.ops.object.mode_set(mode='OBJECT')
    activate(h)
    for mod in h.modifiers:
        if mod.type == 'ARMATURE':
            bpy.ops.object.modifier_apply(modifier=mod.name)
    activate(rig); bpy.ops.object.mode_set(mode='POSE'); bpy.ops.pose.armature_apply(selected=False); bpy.ops.object.mode_set(mode='OBJECT')
    m = h.modifiers.new('Armature', 'ARMATURE'); m.object = rig

    me = h.data
    body = group_verts(h, 'body'); tights = group_verts(h, 'helper-tights'); skirt = group_verts(h, 'helper-skirt')
    hairv = group_verts(h, 'helper-hair')
    eyesL = group_verts(h, 'helper-l-eye'); eyesR = group_verts(h, 'helper-r-eye')
    lashes = set().union(*[group_verts(h, g) for g in ('helper-l-eyelashes-1', 'helper-l-eyelashes-2', 'helper-r-eyelashes-1', 'helper-r-eyelashes-2')])
    BONES.clear(); BONES.update(rig.data.bones.keys()); dom = dominant_bones(h)
    scalp = group_verts(h, 'scalp'); earsv = group_verts(h, 'ears'); lipsv = group_verts(h, 'lips'); nails = group_verts(h, 'fingernails')
    co = {v.index: (h.matrix_world @ v.co) for v in me.vertices}
    pelvisZ = (rig.matrix_world @ rig.data.bones['pelvis'].head_local).z
    waist = pelvisZ + .07
    ankle = (rig.matrix_world @ rig.data.bones['foot_l'].head_local).z + .03
    neckZ = (rig.matrix_world @ rig.data.bones['neck_01'].head_local).z

    def fdom(p):
        c = {}
        for vi in p.vertices: c[dom[vi]] = c.get(dom[vi], 0) + 1
        return max(c, key=c.get)
    def allin(p, s): return all(vi in s for vi in p.vertices)
    def zc(p): return sum(co[vi].z for vi in p.vertices) / len(p.vertices)

    sleeve_bones = {'upperarm_l', 'upperarm_r'} | ({'lowerarm_l', 'lowerarm_r'} if outfit in ('fullshirt', 'kurta', 'kurta_m') else set())
    torso_bones = {'spine_01', 'spine_02', 'spine_03', 'clavicle_l', 'clavicle_r', 'pelvis'} | sleeve_bones
    def is_shirt(p):
        if not allin(p, body): return False
        d = fdom(p)
        if d in ('neck_01',) and zc(p) < neckZ - .005: return True
        if d not in torso_bones: return False
        if d in ('lowerarm_l', 'lowerarm_r'):  # stop full sleeves a little above the wrist
            hand = rig.data.bones['hand_' + d[-1]].head_local
            if min((co[vi] - (rig.matrix_world @ hand)).length for vi in p.vertices) < .045: return False
        if d in ('upperarm_l', 'upperarm_r') and outfit in ('halfshirt', 'tshirt'):
            elbow = rig.matrix_world @ rig.data.bones['lowerarm_' + d[-1]].head_local
            sh = rig.matrix_world @ rig.data.bones['upperarm_' + d[-1]].head_local
            if min((co[vi] - elbow).length for vi in p.vertices) < (elbow - sh).length * .42: return False
        return zc(p) > waist - (.075 if outfit in ('halfshirt', 'fullshirt', 'tshirt') else .02)
    def is_pants(p):
        if not allin(p, body): return False
        d = fdom(p)
        if d not in ('pelvis', 'thigh_l', 'thigh_r', 'calf_l', 'calf_r'): return False
        return zc(p) > ankle and zc(p) < waist - .035

    shirt_faces = {p.index for p in me.polygons if is_shirt(p)}
    pants_faces = {p.index for p in me.polygons if is_pants(p)}
    hidden_body = set()
    for p in me.polygons:
        if p.index in shirt_faces or p.index in pants_faces:
            # body under clothing is removed (keeps the mesh light and stops skin poking through)
            hidden_body.add(p.index)

    def dup(o, nm):
        n = o.copy(); n.data = o.data.copy(); n.name = nm; n.data.name = nm
        bpy.context.collection.objects.link(n); return n

    parts = {}
    sh = dup(h, name + '_Shirt'); keep_faces(sh, lambda p: p.index in shirt_faces); parts['shirt'] = sh
    pa = dup(h, name + '_Pants'); keep_faces(pa, lambda p: p.index in pants_faces); parts['pants'] = pa
    if outfit in ('kurta', 'kurta_m'):
        kneeZ = (rig.matrix_world @ rig.data.bones['calf_l'].head_local).z
        ks = dup(h, name + '_KurtaSkirt'); keep_faces(ks, lambda p: allin(p, skirt) and zc(p) > kneeZ - .07 and zc(p) < waist + .03); parts['skirt'] = ks
    eyeZ = sum(co[v].z for v in eyesL) / len(eyesL); eyeY = sum(co[v].y for v in eyesL) / len(eyesL)
    long_back = hair in ('bun', 'pony')
    def is_hair(p):
        if not allin(p, body) or fdom(p) not in ('head', 'neck_01'): return False
        if any(vi in earsv for vi in p.vertices): return False
        if allin(p, scalp): return True
        z = zc(p); n = h.matrix_world.to_3x3() @ p.normal; y = sum(co[vi].y for vi in p.vertices) / len(p.vertices)
        if n.y < -.35: return z > eyeZ + .095          # forehead: only the scalp
        if n.y > .25 and y > eyeY + .1: return z > eyeZ - (.075 if long_back else .055)   # back of the head down to the nape
        return y > eyeY + .03 and z > eyeZ + .035        # sides, above the ears
    import collections
    dbg=collections.Counter()
    for p in me.polygons:
        z=zc(p)
        if z>eyeZ+.03: dbg[(allin(p,body),fdom(p))]+=1
    print('HAIRDBG',eyeZ,dbg.most_common(8))
    bones=set(rig.data.bones.keys());nonbone=[g.name for g in h.vertex_groups if g.name not in bones and not g.name.startswith(('helper','joint'))]
    gi={g.index:g.name for g in h.vertex_groups};nobone=sum(1 for v in me.vertices if not any(gi[e.group] in bones and e.weight>0 for e in v.groups))
    print('NONBONE',nonbone,'verts without bone weight',nobone)
    hr = dup(h, name + '_Hair'); keep_faces(hr, is_hair); parts['hair'] = hr
    ey = dup(h, name + '_Eyes'); keep_faces(ey, lambda p: allin(p, eyesL | eyesR)); parts['eyes'] = ey
    footZ = ankle - .01
    keep_faces(h, lambda p: allin(p, body) and p.index not in hidden_body and not (fdom(p) in ('foot_l', 'foot_r', 'ball_l', 'ball_r') and zc(p) < footZ))
    h.name = name + '_Body'; h.data.name = h.name
    # remove the helper/joint vertex groups that were only needed for selection
    for o in [h] + list(parts.values()):
        for g in list(o.vertex_groups):
            if g.name.startswith(('helper', 'joint', 'Helper', 'Joint')) or g.name in ('body', 'Left', 'Right', 'Mid', 'nipple', 'nippleTip', 'scalp', 'ears', 'toenails', 'genitals', 'HelperGeometry', 'JointCubes'):
                o.vertex_groups.remove(g)

    def smooth(o, f, it):
        activate(o); sm = o.modifiers.new('Sm', 'SMOOTH'); sm.factor = f; sm.iterations = it
        bpy.ops.object.modifier_move_to_index(modifier='Sm', index=0); bpy.ops.object.modifier_apply(modifier='Sm')
    smooth(sh, .6, 14 if gender < .5 else 6); smooth(pa, .5, 4)
    inflate(sh, (.011 if outfit != 'tshirt' else .008) + (.006 if gender < .5 else 0))
    inflate(pa, .009, lambda c, a: a + max(0, (pelvisZ - .45) - c.z) * .06)  # trousers fall a little looser toward the ankle
    if 'skirt' in parts: inflate(parts['skirt'], .016)
    inflate(hr, 0, lambda c, a: (.0095 if hair == 'short' else .0115) + max(0, c.z - (eyeZ + .05)) * .05)

    # brows: a thin strip of forehead skin above each eye, darkened
    eyeC = []
    for s in (eyesL, eyesR):
        c = sum((co[v] for v in s), Vector()) / len(s); eyeC.append(c)
    br = dup(h, name + '_Brows')
    def brow(p):
        c = h.matrix_world @ p.center
        for e in eyeC:
            dx = (c.x - e.x) * (1 if e.x > 0 else -1)   # + toward the temple
            if -.018 < dx < .024 and abs(c.x) > .011:
                arch = .004 * (1 - (dx - .004) ** 2 / .0004) if abs(dx - .004) < .02 else 0
                if .0098 + arch < c.z - e.z < .0152 + arch and (h.matrix_world.to_3x3() @ p.normal).y < -.3: return True
        return False
    keep_faces(br, lambda p: brow(p)); inflate(br, .0016); parts['brows'] = br

    # Materials (named so the game can tint them)
    skin = mat('Skin', (.72, .5, .38), .55)
    h.data.materials.clear(); h.data.materials.append(skin); h.data.materials.append(mat('Lips', (.5, .26, .24), .4)); h.data.materials.append(mat('Nails', (.85, .7, .62), .3))
    lipsv2 = {v.index for v in h.data.vertices}  # indices changed after face deletion; re-read groups
    LG = h.vertex_groups.get('lips'); NG = h.vertex_groups.get('fingernails')
    def ingroup(o, g, p): return g and all(any(e.group == g.index and e.weight > .5 for e in o.data.vertices[vi].groups) for vi in p.vertices)
    for p in h.data.polygons:
        if ingroup(h, LG, p): p.material_index = 1
        elif ingroup(h, NG, p): p.material_index = 2
    for k, mn, col in (('shirt', 'Shirt', (.6, .6, .6)), ('pants', 'Pants', (.3, .32, .36)), ('skirt', 'Shirt', (.6, .6, .6)),
                       ('hair', 'Hair', (.05, .04, .03)), ('lashes', 'Hair', (.05, .04, .03)), ('brows', 'Brows', (.05, .04, .03))):
        if k in parts:
            o = parts[k]; o.data.materials.clear(); o.data.materials.append(mat(mn, col))
    ey.data.materials.clear()
    for mn, col in (('EyeWhite', (.92, .9, .86)), ('Iris', (.18, .1, .05)), ('Pupil', (.01, .01, .01))):
        ey.data.materials.append(mat(mn, col, .1))
    for i, s in enumerate((eyesL, eyesR)):
        pass
    # iris/pupil by angle from the eyeball's forward axis
    centers = eyeC
    for p in ey.data.polygons:
        c = p.center; e = min(centers, key=lambda q: (q - c).length)
        d = (c - e).normalized(); ang = math.degrees(math.acos(max(-1, min(1, -d.y))))
        p.material_index = 2 if ang < 8 else 1 if ang < 19 else 0

    # Hair styles
    head_b = rig.data.bones['head']
    headTop = max(co[v].z for v in hairv); headBack = max(co[v].y for v in hairv)
    def rigid(o, bone):
        g = o.vertex_groups.new(name=bone); g.add([v.index for v in o.data.vertices], 1.0, 'REPLACE')
        md = o.modifiers.new('Armature', 'ARMATURE'); md.object = rig; o.parent = rig
    if hair == 'bun':
        bpy.ops.mesh.primitive_uv_sphere_add(segments=18, ring_count=12, radius=.048, location=(0, headBack - .01, headTop - .085))
        b = bpy.context.active_object; b.scale = (1.15, .85, .9); b.name = name + '_Bun'
        bpy.ops.object.transform_apply(scale=True); b.data.materials.append(mat('Hair', (.05, .04, .03))); rigid(b, 'head'); parts['bun'] = b
    if hair == 'pony':
        bpy.ops.mesh.primitive_cone_add(vertices=14, radius1=.036, radius2=.012, depth=.24, location=(0, headBack + .005, headTop - .2))
        b = bpy.context.active_object; b.rotation_euler = (math.radians(-8), 0, 0); b.name = name + '_Pony'
        bpy.ops.object.transform_apply(rotation=True); b.data.materials.append(mat('Hair', (.05, .04, .03))); rigid(b, 'head'); parts['pony'] = b

    def fill_small_holes(o, maxlen=40):
        bm = bmesh.new(); bm.from_mesh(o.data)
        bmesh.ops.holes_fill(bm, edges=[e for e in bm.edges if e.is_boundary], sides=maxlen)
        bm.to_mesh(o.data); bm.free()
    # holes_fill would also close sleeve and collar openings, so only fill loops that are short
    for k in ('shirt', 'pants'):
        o = parts[k]; bm = bmesh.new(); bm.from_mesh(o.data)
        bnd = [e for e in bm.edges if e.is_boundary]
        # group boundary edges into loops and fill those under 7 cm around
        seen = set(); loops = []
        for e in bnd:
            if e in seen: continue
            stack = [e]; loop = []
            while stack:
                x = stack.pop()
                if x in seen: continue
                seen.add(x); loop.append(x)
                for v in x.verts:
                    for y in v.link_edges:
                        if y.is_boundary and y not in seen: stack.append(y)
            loops.append(loop)
        small = [e for lp in loops if sum(x.calc_length() for x in lp) < .09 for e in lp]
        if small: bmesh.ops.holes_fill(bm, edges=small, sides=0)
        bm.to_mesh(o.data); bm.free(); o.data.update()
    # smooth, even hems: relax only the open edges (collar, sleeves, waist, trouser ends)
    def smooth_hems(o, it=12):
        bm = bmesh.new(); bm.from_mesh(o.data)
        edge = {v.index for e in bm.edges if e.is_boundary for v in e.verts}
        ring = {w.index for v in bm.verts if v.index in edge for e in v.link_edges for w in e.verts}
        bm.free()
        g = o.vertex_groups.new(name='hem'); g.add(list(edge), 1.0, 'REPLACE'); g.add(list(ring - edge), .5, 'REPLACE')
        activate(o); sm = o.modifiers.new('Hem', 'SMOOTH'); sm.factor = .9; sm.iterations = it; sm.vertex_group = 'hem'
        bpy.ops.object.modifier_move_to_index(modifier='Hem', index=0); bpy.ops.object.modifier_apply(modifier='Hem')
        o.vertex_groups.remove(o.vertex_groups['hem'])
    for k in ('shirt', 'pants', 'skirt', 'hair'):
        if k in parts: smooth_hems(parts[k])
    # Lighter meshes for a city full of people
    # keep the face and hands detailed; thin out the rest of the body
    names = {g.index: g.name for g in h.vertex_groups}
    HANDS = ('hand_', 'thumb_', 'index_', 'middle_', 'ring_', 'pinky_')
    keep = [v.index for v in h.data.vertices if any(names[e.group] in ('head', 'neck_01') and e.weight > .5 for e in v.groups)]
    handv = [v.index for v in h.data.vertices if v.index not in set(keep) and any(names[e.group].startswith(HANDS) and e.weight > .5 for e in v.groups)]
    pg = h.vertex_groups.new(name='protect'); pg.add(keep, 1.0, 'REPLACE'); pg.add(handv, .55, 'REPLACE')
    # The protected face and hands keep all their detail, so the overall ratio must leave room for them;
    # a flat ratio made Blender collapse the arms and feet away entirely (people had no arms).
    nk, nall = len(keep), len(h.data.vertices)
    nh = len(handv); body_ratio = min(1.0, (nk + .45 * nh + DECIMATE * (nall - nk - nh)) / max(1, nall))
    print('DECIMATE body', nall, 'protected', nk, 'ratio', round(body_ratio, 3))
    for o in [h] + [parts[k] for k in ('shirt', 'pants', 'skirt') if k in parts]:
        activate(o); dm = o.modifiers.new('Dec', 'DECIMATE'); dm.ratio = DECIMATE
        if o == h: dm.ratio = body_ratio; dm.vertex_group = 'protect'; dm.invert_vertex_group = True; dm.vertex_group_factor = 1.0
        bpy.ops.object.modifier_move_to_index(modifier='Dec', index=0); bpy.ops.object.modifier_apply(modifier='Dec')
    h.vertex_groups.remove(h.vertex_groups['protect'])
    for k, th in (() if os.environ.get('SOLID','0')=='0' else (('shirt', .0035), ('pants', .0035), ('skirt', .003), ('hair', .004))):
        if k in parts:
            o = parts[k]; activate(o); sm = o.modifiers.new('Sol', 'SOLIDIFY'); sm.thickness = th; sm.offset = -1; sm.use_rim = True
            bpy.ops.object.modifier_move_to_index(modifier='Sol', index=0); bpy.ops.object.modifier_apply(modifier='Sol')
    for o in [h] + list(parts.values()):
        activate(o); bpy.ops.object.shade_smooth()
        o.parent = rig
    # One mesh, one material per person: each face carries its part (skin, lips, shirt...) in a second UV
    # channel so the game can colour every part in a single draw call.
    PART = {'Skin': 0, 'Lips': 1, 'Nails': 2, 'Shirt': 3, 'Pants': 4, 'Hair': 5, 'Brows': 6, 'EyeWhite': 7, 'Iris': 8, 'Pupil': 9}
    objs = [h] + list(parts.values())
    for o in objs:
        me = o.data
        while len(me.uv_layers) < 1: me.uv_layers.new(name='UVMap')
        pl = me.uv_layers.new(name='Part')
        for poly in me.polygons:
            mn = me.materials[poly.material_index].name.split('.')[0] if me.materials else 'Skin'
            v = (PART.get(mn, 0) + .5) / 16
            for li in poly.loop_indices: pl.data[li].uv = (v, .5)
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = h
    bpy.ops.object.join()
    h.name = name + '_Person'; h.data.name = h.name
    h.data.materials.clear(); h.data.materials.append(mat('Person', (1, 1, 1), .6))
    for poly in h.data.polygons: poly.material_index = 0
    return rig, h, {}

if __name__ == '__main__':
    rigs = []
    for spec in PEOPLE:
        if ONLY and spec[0] != ONLY: continue
        # build each person in its own scene so names stay unique
        sc = bpy.data.scenes.new('S_' + spec[0]); bpy.context.window_manager  # noqa
        rig, body, parts = build(spec)
        objs = [rig, body] + list(parts.values())
        info = {o.name: len(o.data.vertices) for o in objs if o.type == 'MESH'}
        print('BUILT', spec[0], sum(info.values()), info)
        bpy.ops.object.select_all(action='DESELECT')
        for o in objs: o.select_set(True)
        p = OUT.replace('.glb', '-' + spec[0] + '.glb')
        bpy.ops.export_scene.gltf(filepath=p, use_selection=True, export_format='GLB', export_skins=True, export_animations=False,
                                  export_morph=False, export_apply=False, export_yup=True, export_texcoords=True, export_normals=True)
        print('EXPORTED', p, os.path.getsize(p))
