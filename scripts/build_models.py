"""Blender 4.x Python: original modular Mumbai city assets. Run blender -b -t 2 -P scripts/build_models.py.
Coordinates are authored in game-space (x, up, z); exporter converts Blender Z-up to glTF Y-up.
"""
import bpy, math, random, os
from mathutils import Vector
from pathlib import Path
from math import pi,sin,cos
import numpy as np
OUT=Path(__file__).resolve().parents[1]/'assets'
bpy.ops.wm.read_factory_settings(use_empty=True)
random.seed(112)
rng=np.random.default_rng(33)
def xyz(p):return (p[0],-p[2],p[1])
def lin(c):
 c=c/255
 return c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4
def rgb(v):return tuple(lin((v>>n)&255) for n in [16,8,0])
def image(name,a,noncolor=False):
 h,w,_=a.shape; im=bpy.data.images.new(name,w,h,alpha=True); im.colorspace_settings.name='Non-Color' if noncolor else 'sRGB'; im.pixels.foreach_set(a.astype(np.float32).ravel()); im.pack();return im
# Physically based packed texture maps: multiscale plaster, woven fabric, leather grain, rubber.
tex={}
for name,amp,scale in [('plaster',.26,8),('cloth',.18,16),('leather',.13,9),('concrete',.29,7),('wood',.22,4)]:
 n=96; xx,yy=np.meshgrid(np.arange(n),np.arange(n))
 fine=rng.random((n,n))-.5
 grain=.4*np.sin(xx/3+np.sin(yy/11)*2)+.22*np.sin(yy/6)+.25*np.sin((xx+yy)/10)+fine*.5
 if name=='cloth':grain=(np.sin(xx*pi/2)*np.sin(yy*pi/2)*.5+fine*.22)
 if name=='wood':grain=np.sin(xx*.43+np.sin(yy*.11)*1.5)*.4+fine*.22
 height=grain*amp; color=np.clip(.90+height,0,1)
 rgba=np.ones((n,n,4));rgba[:,:,:3]=color[:,:,None];al=image(name+' albedo',rgba)
 dy,dx=np.gradient(height);normal=np.stack([-dx*2.8,-dy*2.8,np.ones_like(dx)],axis=2);normal/=np.linalg.norm(normal,axis=2,keepdims=True);rgba[:,:,:3]=normal*.5+.5;nm=image(name+' normal',rgba,True)
 tex[name]=(al,nm)
def material(name,col,rough=.7,metal=0,texture=None,alpha=1):
 m=bpy.data.materials.new(name);m.use_nodes=True;p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*rgb(col),alpha);p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal;p.inputs['Alpha'].default_value=alpha;m.diffuse_color=(*rgb(col),alpha)
 if alpha<1:m.surface_render_method='DITHERED'
 if texture:
  al,nm=tex[texture];nodes=m.node_tree.nodes;links=m.node_tree.links;im=nodes.new('ShaderNodeTexImage');im.image=al; # tinted by runtime or actual base color; bake tint into image for glTF
  a=np.array(al.pixels[:]).reshape(al.size[1],al.size[0],4); tint=np.array([(col>>16)&255,(col>>8)&255,col&255])/255; a[:,:,:3]*=tint
  tinted=image(name+'_base_color',a);im.image=tinted;links.new(im.outputs['Color'],p.inputs['Base Color'])
  ni=nodes.new('ShaderNodeTexImage');ni.image=nm;nr=nodes.new('ShaderNodeNormalMap');nr.inputs['Strength'].default_value=.43;links.new(ni.outputs['Color'],nr.inputs['Color']);links.new(nr.outputs['Normal'],p.inputs['Normal'])
 return m
M={}
def m(name,col,rough=.7,metal=0,texture=None,alpha=1):
 if name not in M:M[name]=material(name,col,rough,metal,texture,alpha)
 return M[name]
plaster=m('Weathered lime plaster',0xb5a28b,.92,0,'plaster');chawl=m('Chawl terracotta stucco',0xa28169,.91,0,'plaster');stone=m('Basalt and concrete',0x777775,.87,0,'concrete');white=m('Weathered ivory',0xd4c9b4,.78,0,'plaster')
steel=m('Brushed metal',0x777b7d,.39,.72);iron=m('Dark painted steel',0x333a3b,.59,.45);char=m('Rubber',0x222426,.93,0,'leather')
glass=m('Smoked glass',0x364e58,.18,.55);clear=m('Glazing',0x789ca7,.16,.05,None,.25)
wood=m('Teak grain',0x8b6240,.68,0,'wood');leather=m('Seat upholstery',0x3d5559,.77,0,'leather');paper=m('Off white paper',0xe6d6ba,.84);metal=m('Chrome',0xd5d6d5,.23,.88)
gold=m('Taxi yellow paint',0xc9a137,.39,.36);black=m('Deep charcoal paint',0x242a2c,.31,.45);red=m('Tail lamp',0xa9272a,.33,.18);lamp=m('Headlamp glass',0xe9e6d5,.21,.26);maroon=m('Local purple livery',0x735069,.48,.3)
cloth=m('Clothing tint',0xffffff,.88,0,'cloth');denim=m('Trouser tint',0xffffff,.89,0,'cloth');skin=m('Skin tint',0xffffff,.69,0,'leather');hair=m('Hair',0x282321,.84);shoes=m('Shoe tint',0xffffff,.77);lip=m('Lips',0x835446,.82);sclera=m('Eye white',0xd8d3c5,.38);iris=m('Eye iris',0x323028,.38)
shoeUpper=m('Sneaker upper tint',0xffffff,.86,0,'cloth');sole=m('Cream EVA sole',0xe7dcc7,.83,0,'concrete');stitch=m('Cotton stitch',0xe7dfcf,.88)
leaf=m('Foliage olive',0x4f6539,.84);leaf2=m('Foliage deep jade',0x364e31,.85);bark=m('Bark',0x6c5540,.92,0,'wood')
def root(name,parent=None,loc=(0,0,0)):
 o=bpy.data.objects.new(name,None);bpy.context.collection.objects.link(o);o.parent=parent;o.location=xyz(loc);return o
class Builder:
 def __init__(self, parent,name):self.p=parent;self.name=name;self.v=[];self.f=[];self.mi=[];self.sm=[];self.mats=[]
 def add(self,v,f,mat,smooth=False):
  n=len(self.v);self.v.extend(v);self.f.extend(tuple(i+n for i in face) for face in f)
  if mat not in self.mats:self.mats.append(mat)
  self.mi.extend([self.mats.index(mat)]*len(f));self.sm.extend([smooth]*len(f))
 def box(self,c,d,mat):
  x,y,z=c;a,b,e=[s/2 for s in d];vs=[(x+sx*a,y+sy*b,z+sz*e) for sx,sy,sz in [(-1,-1,-1),(1,-1,-1),(1,1,-1),(-1,1,-1),(-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)]]
  self.add(vs,[(0,3,2,1),(4,5,6,7),(0,4,7,3),(1,2,6,5),(0,1,5,4),(3,7,6,2)],mat)
 def quad(self,v,mat):self.add(v,[(0,1,2,3),(3,2,1,0)],mat)
 def ring(self,center,rx,ry,n,axis='z',exp=1):
  def v(t):
   c=math.copysign(abs(cos(t))**exp,cos(t))*rx;s=math.copysign(abs(sin(t))**exp,sin(t))*ry;x,y,z=center
   return (x+c,y+s,z) if axis=='z' else (x+c,y,z+s) if axis=='y' else (x,y+c,z+s)
  return [v(i*2*pi/n) for i in range(n)]
 def loft(self,sections,mat,axis='z',n=16,exp=1,cap=True,smooth=True):
  # sections [(center, radius horizontal, radius vertical)]
  vs=sum([self.ring(c,a,b,n,axis,exp) for c,a,b in sections],[]);f=[]
  for k in range(len(sections)-1):
   for j in range(n):a=k*n+j;b=k*n+(j+1)%n;f.append((a,b,b+n,a+n))
  if cap:f += [tuple(reversed(range(n))),tuple(range((len(sections)-1)*n,len(sections)*n))]
  axisidx={'x':0,'y':1,'z':2}[axis];delta=sections[-1][0][axisidx]-sections[0][0][axisidx]
  if (axis=='y' and delta>0) or (axis!='y' and delta<0):f=[tuple(reversed(face)) for face in f]
  self.add(vs,f,mat,smooth)
 def ell(self,c,d,mat,n=16,k=9):
  x,y,z=c;a,b,e=d;sections=[((x,y+b*sin(t),z),max(.0001,a*cos(t)),max(.0001,e*cos(t))) for t in [(-pi/2+.01)+i*(pi-.02)/(k-1) for i in range(k)]]
  self.loft(sections,mat,'y',n,1,True,True)
 def rod(self,a,b,r,mat,n=8,r2=None):
  av,bv=Vector(a),Vector(b);d=(bv-av).normalized();side=d.cross(Vector((0,1,0)))
  if side.length<.01:side=d.cross(Vector((1,0,0)))
  side.normalize();other=d.cross(side).normalized();r2=r if r2 is None else r2
  v=[tuple(p+side*cos(i*2*pi/n)*rad+other*sin(i*2*pi/n)*rad) for p,rad in [(av,r),(bv,r2)] for i in range(n)];f=[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]+[tuple(reversed(range(n))),tuple(range(n,2*n))];self.add(v,f,mat,True)
 def path(self,pts,r,mat,n=6):
  for a,b in zip(pts,pts[1:]):self.rod(a,b,r,mat,n)
 def finish(self):
  if not self.v:return
  mesh=bpy.data.meshes.new(self.name+'Mesh');mesh.from_pydata([xyz(p) for p in self.v],[],self.f);mesh.update()
  o=bpy.data.objects.new(self.name,mesh);bpy.context.collection.objects.link(o);o.parent=self.p
  for mat in self.mats:mesh.materials.append(mat)
  for i,p in enumerate(mesh.polygons):p.material_index=self.mi[i];p.use_smooth=self.sm[i]
  # Planar projected UV for tiling baked textures; local models textured at real-world density.
  uv=mesh.uv_layers.new(name='UVMap').data
  for poly in mesh.polygons:
   normal=poly.normal;axis=max(range(3),key=lambda k:abs(normal[k]));a,b=[x for x in range(3) if x!=axis]
   for li in poly.loop_indices:
    v=mesh.vertices[mesh.loops[li].vertex_index].co;uv[li].uv=(v[a]*2.5,v[b]*2.5)
  return o
def export(name,roots):
 bpy.ops.object.select_all(action='DESELECT')
 for r in roots:
  r.select_set(True)
  for o in r.children_recursive:o.select_set(True)
 bpy.ops.export_scene.gltf(filepath=str(OUT/(name+'.glb')),export_format='GLB',use_selection=True,export_apply=True,export_materials='EXPORT',export_yup=True,export_texcoords=True,export_normals=True,export_image_format='AUTO',export_lights=False)
 print('EXPORTED',name,os.path.getsize(OUT/(name+'.glb')),flush=True)
def building(name,kind):
 p=root(name);b=Builder(p,name+'Shell');mat=chawl if kind=='chawl' else plaster;h=3.2
 b.box((0,h/2,0),(16,h,20),mat)
 # 3D windows on all four facades; molded jambs, awnings, sills, grills and recessed looking trim
 for side in [-1,1]:
  for i in range(4):
   x=-6+i*4;z=side*10.035
   if kind=='office':
    b.box((x,1.69,z),(3.64,2.53,.11),glass)
    for a in [-1.73,0,1.73]:b.box((x+a,1.69,z+side*.083),(.065,2.63,.09),metal)
    b.box((x,1.60,z+side*.08),(3.64,.06,.1),iron)
   else:
    b.box((x,1.65,z),(2.75,1.95,.12),iron);b.box((x,1.65,z+side*.075),(2.45,1.68,.055),glass)
    for a in [-1.31,1.31]:b.box((x+a,1.65,z+side*.10),(.13,2.00,.13),white)
    for a in [-.72,0,.72]:b.box((x+a,1.65,z+side*.12),(.052,1.84,.08),iron)
    for y in [.77,1.55,2.61]:b.box((x,y,z+side*.14),(2.7,.09,.24),white)
    if side==1 or kind=='chawl':
     b.box((x,.52,z+side*.56),(3.05,.18,1.04),stone)
     b.box((x,.65,z+side*1.02),(3.05,.29,.13),white)
     for a in [-1.42,-.95,-.47,0,.47,.95,1.42]:b.rod((x+a,.78,z+side*1.02),(x+a,1.49,z+side*1.02),.027,iron)
     b.rod((x-1.45,1.49,z+side*1.02),(x+1.45,1.49,z+side*1.02),.042,iron)
     b.box((x+1.12,1.9,z+side*.21),(.63,.48,.38),white)
     for k in range(4):b.box((x+1.12,1.73+k*.105,z+side*.414),(.51,.035,.04),iron)
     if kind=='chawl':
      for j in range(3):
       col=[m('Clothes indigo',0x52677c),m('Clothes rust',0xab735b),m('Clothes ochre',0xbfa56c)][j]
       b.quad([(x-.7+j*.46,1.46,z+side*.88),(x-.27+j*.46,1.46,z+side*.88),(x-.30+j*.46,.87,z+side*.99),(x-.73+j*.46,.94,z+side*.99)],col)
   if i%2==0:b.rod((x+1.87,0,z+side*.15),(x+1.87,h,z+side*.15),.045,iron)
  for i in range(5):
   z=-8+i*4;x=side*8.04;b.box((x,1.68,z),(.10,1.88,2.36),glass)
   for j in [-1.21,0,1.21]:b.box((x+side*.06,1.68,z+j),(.11,1.98,.085),white)
   b.box((x+side*.07,.72,z),(.24,.10,2.58),stone)
  b.box((0,h-.06,side*10.11),(16.1,.15,.35),stone);b.box((side*8.1,h-.06,0),(.35,.15,20.1),stone)
 b.finish();return p
def rooftop():
 p=root('RoofServices');b=Builder(p,'RooftopServices')
 b.box((0,.13,0),(16,.26,20),stone)
 for x in [-7.87,7.87]:b.box((x,.65,0),(.23,.78,20),plaster)
 for z in [-9.87,9.87]:b.box((0,.65,z),(16,.78,.23),plaster)
 for x,z in [(-5,3),(4,-4)]:
  b.rod((x,.45,z),(x,1.7,z),.83,iron,n=20);b.rod((x,1.7,z),(x,1.78,z),.87,iron,n=20)
  for t in range(6):b.rod((x,.53+t*.18,z),(x,.58+t*.18,z),.857,steel,n=20)
  b.path([(x+.9,.7,z),(x+1.15,.7,z),(x+1.15,.22,z)],.06,steel)
 b.box((1,1.15,5),(3.6,2.1,3),plaster);b.box((1,2.26,5),(3.82,.16,3.2),stone)
 for px in [-5,5]:b.rod((px,.2,-7),(px,2,-7),.05,steel);b.rod((px-.6,1.8,-7),(px+.6,1.8,-7),.024,steel)
 b.finish();return p
def front(name,kind):
 p=root(name);b=Builder(p,name+'Facade');wall=m('Shop stone',0x6c6255,.79,0,'plaster') if kind=='cafe' else m('Naaw shop charcoal',0x363d38,.66,0,'plaster') if kind=='naaw' else m('Mall steel cladding',0x697477,.53,.4)
 b.box((0,1.55,0),(6.2,3.1,.33),wall)
 for x in [-2.95,-1.12,1.12,2.95]:b.box((x,1.34,.23),(.10,2.52,.12),steel)
 for x,w in [(-2.02,1.7),(0,1.94),(2.02,1.7)]:b.box((x,1.29,.248),(w,2.35,.11),glass);b.box((x,.25,.33),(w,.22,.16),wood if kind=='cafe' else metal)
 for x in [-.08,.08]:b.box((x,1.27,.34),(.045,2.34,.09),steel)
 for x in [-.18,.18]:b.rod((x,1.03,.42),(x,1.67,.42),.027,metal)
 b.box((0,2.77,.31),(6.05,.55,.16),wall)
 if kind=='cafe':
  for i in range(18):b.box((-2.89+i*.34,2.48,.61),(.31,.08,.63),wood)
  b.box((0,2.43,.95),(6.18,.14,.12),iron)
 else:
  b.box((0,2.46,.48),(6.23,.11,.45),metal)
  for i in range(9):b.box((-2.8+i*.7,2.38,.58),(.21,.035,.16),lamp)
 b.finish();return p
export('architecture',[building('ApartmentFloor','apt'),building('ChawlFloor','chawl'),building('OfficeFloor','office'),rooftop()]);export('storefronts',[front('CafeFront','cafe'),front('NaawFront','naaw'),front('MallFront','mall')])
def wheel(p,name,loc,r=.32,width=.18):
 q=root(name,p,loc);b=Builder(q,name+'Detail');b.loft([((x,0,0),rr,rr) for x,rr in [(-width/2,.84*r),(-width*.39,r),(width*.39,r),(width/2,.84*r)]],char,'x',20,.91)
 for side in [-1,1]:
  b.rod((side*width/2,0,0),(side*(width/2+.011),0,0),r*.73,steel,n=20)
  b.rod((side*(width/2+.013),0,0),(side*(width/2+.021),0,0),r*.56,iron,n=20)
  for i in range(7):
   t=i*2*pi/7;b.rod((side*(width/2+.025),0,0),(side*(width/2+.022),r*.62*cos(t),r*.62*sin(t)),r*.055,metal,n=6)
  b.rod((side*(width/2+.03),0,0),(side*(width/2+.043),0,0),r*.19,metal,n=12)
 b.finish();return q
def sedan(name,taxi=False,suv=False):
 p=root(name);b=Builder(p,name+'Coachwork');paint=black if taxi else m('CarPaintTint',0xffffff,.32,.48);roofM=gold if taxi else paint
 # Lengthwise shaped body panels, rounded shoulders and hood; lowered floor.
 rows=[(-1.90,.58,.49,.24),(-1.79,.80,.51,.29),(-1.48,.87,.56,.31),(-.90,.90,.54,.31),(0,.87,.54,.30),(.87,.88,.55,.31),(1.40,.87,.54,.28),(1.76,.79,.46,.23),(1.91,.60,.42,.19)]
 b.loft([((0,cy,z),rx,hh) for z,rx,cy,hh in rows],paint,'z',20,.52)
 # Real roofline and sloped windscreen; glass canopy with paint rails and window pillar trim.
 h=1.62 if suv else 1.47
 cabin=[((0,.85,-1.36),.70,.04),((0,1.08,-1.07),.73,.23),((0,1.14,-.75),.70,h-1.14),((0,1.14,.35),.70,h-1.14),((0,1.05,.81),.70,.22),((0,.84,1.11),.68,.035)]
 b.loft(cabin,glass,'z',16,.58)
 b.loft([((0,h-.065,-.69),.49,.07),((0,h-.04,-.49),.60,.065),((0,h-.02,.17),.60,.07),((0,h-.07,.52),.49,.045)],roofM,'z',14,.56)
 for side in [-1,1]:
  for z in [-.93,.06,.69]:b.path([(side*.728,.91,z),(side*.66,1.22,z*.83),(side*.54,h-.04,z*.78)],.035,roofM,6)
  b.path([(side*.83,.76,-1.50),(side*.871,.77,-.74),(side*.866,.76,.72),(side*.80,.72,1.48)],.018,metal,5)
  for z in [-.63,.38]:b.box((side*.876,.77,z),(.044,.046,.18),metal)
  b.rod((side*.75,1.03,.72),(side*.99,1.10,.72),.034,paint)
  b.ell((side*1.015,1.11,.74),(.12,.065,.14),paint,n=12,k=6)
  for z in [-1.16,1.16]:
   wheel(p,'Wheel_'+str(side)+'_'+str(z), (side*.85,.33,z),.33,.22)
   # Fenders with smooth arched trim.
   pts=[(side*.873,.34+.365*sin(t),z+.365*cos(t)) for t in [i*pi/12 for i in range(13)]];b.path(pts,.027,iron,6)
  b.ell((side*.60,.60,1.77),(.23,.085,.14),lamp,n=12,k=6);b.ell((side*.62,.64,-1.76),(.23,.10,.13),red,n=12,k=6)
 b.box((0,.43,1.875),(.91,.28,.055),iron)
 for x in [-.42,-.31,-.2,-.1,0,.1,.2,.31,.42]:b.box((x,.43,1.91),(.026,.24,.026),metal)
 b.box((0,.27,1.91),(.46,.11,.025),paper);b.box((0,.40,-1.905),(.44,.12,.025),paper)
 if taxi:b.loft([((0,h+.08,-.22),.27,.09),((0,h+.08,.14),.27,.09)],gold,'z',12,.55)
 b.finish();return p
def auto():
 p=root('Rickshaw');b=Builder(p,'RickshawBody')
 b.loft([((0,.62,-1.19),.52,.39),((0,.62,-.93),.67,.40),((0,.60,.04),.66,.32),((0,.50,.67),.43,.34),((0,.54,1.05),.28,.28)],black,'z',18,.6)
 b.loft([((0,1.68,-1.05),.63,.18),((0,1.77,-.82),.70,.15),((0,1.77,.3),.66,.15),((0,1.61,.78),.39,.12)],black,'z',16,.68)
 b.loft([((0,1.07,.38),.59,.29),((0,1.02,.8),.46,.35),((0,.82,1.07),.27,.31)],gold,'z',16,.65)
 b.quad([(-.47,1.25,.82),(.47,1.25,.82),(.39,1.66,.68),(-.39,1.66,.68)],glass)
 for s in [-1,1]:
  b.path([(s*.49,1.1,.82),(s*.42,1.66,.68),(s*.64,1.77,-.84),(s*.63,.88,-.96)],.044,gold)
  wheel(p,'Wheel_'+str(s),(s*.58,.3,-.68),.30,.18)
 b.box((0,.81,-.62),(1.1,.19,.66),leather);b.box((0,1.11,-.92),(1.1,.62,.14),leather)
 b.ell((0,.66,1.13),(.17,.14,.07),lamp);wheel(p,'Wheel_front',(0,.30,.92),.28,.17);b.ell((0,.60,.93),(.18,.13,.33),gold)
 b.finish();return p
def bus():
 p=root('CityBus');b=Builder(p,'BusBody');paint=m('City bus muted vermilion',0x9b4037,.54,.28)
 b.loft([((0,1.46,-3.53),.98,1.25),((0,1.5,-3.26),1.07,1.40),((0,1.51,3.22),1.07,1.4),((0,1.44,3.51),.98,1.23)],paint,'z',24,.40)
 for x in [-1.086,1.086]:
  for i in range(5):
   z=-2.56+i*1.24;b.box((x,2.06,z),(.03,.98,1.11),glass);b.box((x,1.76,z),(.055,.045,1.14),metal)
  for z in [-2.26,2.26]:wheel(p,'Wheel_'+str(x)+'_'+str(z),(x,.44,z),.44,.25)
 b.box((0,2.08,3.51),(1.79,1.02,.07),glass);b.box((0,2.07,-3.51),(1.82,.95,.07),glass)
 for s in [-1,1]:b.box((s*.74,.85,3.54),(.36,.20,.055),lamp);b.box((s*.75,.87,-3.54),(.25,.22,.045),red)
 b.box((0,.54,3.53),(1.35,.27,.07),iron)
 b.finish();return p
export('road-cars',[sedan('Sedan'),sedan('Taxi',True),sedan('SUV',False,True)]);export('road-transit',[auto(),bus()])
def coach():
 p=root('LocalCoach');b=Builder(p,'CoachShell')
 # floor, passenger windows and open doorways, with rounded roof skin.
 b.box((0,.30,0),(2.63,.30,9.30),iron);b.box((0,.47,0),(2.49,.065,9.18),stone)
 b.loft([((0,3.16,-4.65),1.24,.19),((0,3.17,-4.47),1.33,.30),((0,3.17,4.47),1.33,.30),((0,3.16,4.65),1.24,.19)],white,'z',20,.60)
 for end in [-1,1]:
  b.box((0,1.61,end*4.59),(2.59,2.68,.13),white)
  b.box((0,2.27,end*4.68),(1.91,.92,.05),glass)
  b.box((0,1.08,end*4.68),(2.4,.45,.05),maroon)
  for x in [-.91,.91]:b.ell((x,1.50,end*4.69),(.13,.13,.045),lamp)
 for side in [-1,1]:
  x=side*1.30
  for z in [-2.65,2.65]:
   b.box((x,.94,z),(.12,1.30,3.91),white);b.box((x,1.03,z),(.15,.53,3.91),maroon);b.box((x,2.89,z),(.12,.51,3.91),white)
  for z in [-4.55,-2.70,-.76,.76,2.70,4.55]:b.box((x,2.16,z),(.12,1.00,.17),white)
  for z in [-3.52,-1.73,1.73,3.52]:
   b.box((x,2.17,z),(.045,.91,1.27),clear);b.box((x,1.71,z),(.10,.10,1.42),steel)
   for yy in [1.94,2.16,2.38]:b.rod((x+side*.045,yy,z-.68),(x+side*.045,yy,z+.68),.021,steel)
   # Seat maps use actual seat curves and metal support 
   b.loft([((side*.92,.73,z-.57),.32,.10),((side*.92,.73,z+.57),.32,.10)],leather,'z',12,.56)
   b.box((side*1.14,1.12,z),(.11,.64,1.14),leather)
   for zz in [z-.42,z+.42]:b.rod((side*.86,.48,zz),(side*.86,.66,zz),.043,steel)
  for z in [-3.8,-1.4,1.4,3.8]:b.rod((side*.64,.5,z),(side*.64,2.97,z),.025,metal)
  b.rod((side*.64,2.86,-4.16),(side*.64,2.86,4.16),.029,metal)
  for k in range(10):
   z=-3.9+k*.83;b.rod((side*.64,2.84,z),(side*.64,2.65,z),.017,steel);b.path([(side*.64-.075,2.64,z),(side*.64,2.48,z),(side*.64+.075,2.64,z),(side*.64-.075,2.64,z)],.018,iron)
  for slide in [-1,1]:
   d=root('Door_'+str(side)+'_'+str(slide),p,(side*1.30,1.56,slide*.35));db=Builder(d,'DoorLeaf')
   db.box((0,-.42,0),(.12,1.46,.68),white);db.box((0,-.49,0),(.14,.48,.68),maroon);db.box((0,.61,0),(.11,.55,.65),glass);db.box((0,1.10,0),(.12,.36,.68),white)
   db.rod((-side*.082,.17,-slide*.27),(-side*.082,.68,-slide*.27),.027,steel);db.finish()
 for z in [-3.1,3.1]:
  for x in [-1.07,1.07]:wheel(p,'RailWheel_'+str(x)+'_'+str(z),(x,.23,z),.27,.18)
 b.box((0,3.45,-1.4),(1.28,.2,1.6),steel)
 b.path([(-.61,3.48,-1.7),(0,4.46,-3.20),(.61,3.48,-4.3)],.035,steel);b.rod((-.55,4.46,-3.2),(.55,4.46,-3.2),.031,metal)
 b.finish();return p
export('rail',[coach()])
# Modular articulated character with realistic head-to-body ratio, anatomically shaped neck, clothing,
# shoes and finger/face details; rig nodes retained for the runtime gait.
def person():
 p=root('Civilian');hip=root('Hip',p,(0,.92,0));b=Builder(hip,'Torso')
 b.loft([((0,-.10,0),.158,.099),((0,.04,0),.18,.117),((0,.13,0),.172,.107)],denim,'y',20,.91)
 b.loft([((0,.055,0),.171,.108),((0,.16,0),.160,.106),((0,.28,.006),.174,.109),((0,.40,.011),.188,.115),((0,.49,.002),.205,.102),((0,.55,0),.16,.081),((0,.59,0),.069,.061)],cloth,'y',24,.89)
 b.loft([((0,.57,0),.067,.062),((0,.67,0),.059,.059)],skin,'y',14)
 b.path([(-.073,.57,.053),(0,.514,.095),(.073,.57,.053)],.010,denim,8)
 b.path([(0,.51,.102),(0,.28,.119),(0,.07,.11)],.0045,denim,6)
 for i in range(5):b.ell((0,.14+i*.080,.117),(.0065,.007,.004),paper,n=8,k=4)
 b.finish()
 head=root('Head',hip,(0,.75,0));hb=Builder(head,'Face')
 hb.loft([((0,-.104,.018),.038,.043),((0,-.082,.017),.071,.073),((0,-.040,.008),.088,.085),((0,.005,0),.093,.089),((0,.057,-.006),.087,.087),((0,.102,-.012),.06,.068),((0,.127,-.013),.016,.025)],skin,'y',24,1)
 hb.ell((0,-.026,.080),(.019,.043,.029),skin,n=14,k=8);hb.ell((0,-.043,.103),(.020,.014,.021),skin,n=14,k=6)
 for side in [-1,1]:
  hb.ell((side*.090,-.006,-.004),(.017,.033,.019),skin,n=12,k=7)
  hb.ell((side*.096,-.006,.008),(.008,.019,.007),lip,n=10,k=5)
  hb.ell((side*.038,.012,.074),(.024,.008,.014),skin,n=14,k=6)
  eye=root('EyeL' if side<0 else 'EyeR',head,(side*.039,.009,.082));eb=Builder(eye,'Eye');eb.ell((0,0,0),(.017,.0075,.0058),sclera,n=12,k=7);eb.ell((0,0,.0055),(.006,.006,.0027),iris,n=10,k=5);eb.finish()
  hb.path([(side*.019,.031,.079),(side*.041,.037,.079),(side*.061,.027,.073)],.0042,hair,6)
 hb.finish()
 mouth=root('Mouth',head,(0,-.070,.080));mb=Builder(mouth,'Lips');mb.ell((0,.002,.005),(.024,.0048,.007),lip,n=16,k=6);mb.finish()
 hp=root('Hair',head);h=Builder(hp,'HairCut')
 h.loft([((0,.037,-.02),.095,.082),((0,.073,-.015),.091,.087),((0,.112,-.013),.067,.067),((0,.143,-.010),.028,.041),((0,.151,-.009),.003,.007)],hair,'y',24)
 for s in [-1,1]:h.ell((s*.077,.025,-.023),(.020,.048,.058),hair,n=12,k=6)
 h.finish()
 long=root('LongHair',head);l=Builder(long,'HairBack');l.loft([((0,.064,-.05),.09,.07),((0,-.03,-.07),.095,.065),((0,-.15,-.08),.077,.044),((0,-.23,-.077),.044,.019)],hair,'y',16);l.finish()
 beard=root('Beard',head);bd=Builder(beard,'BeardDetail');bd.path([(-.060,-.055,.06),(-.046,-.088,.062),(0,-.102,.057),(.046,-.088,.062),(.060,-.055,.06)],.011,hair,8);bd.finish()
 bag=root('Bag',hip);bg=Builder(bag,'Daypack');bg.ell((0,.30,-.19),(.13,.23,.10),iron,n=16,k=9)
 for s in [-1,1]:bg.path([(s*.10,.49,-.16),(s*.13,.49,.06),(s*.13,.37,.12),(s*.116,.14,.105)],.022,iron,8)
 bg.finish()
 for i,s in enumerate([-1,1]):
  th=root('Thigh'+str(i),hip,(s*.099,-.035,0));tb=Builder(th,'TrousersUpper')
  tb.loft([((0,.045,0),.089,.084),((0,-.09,.005),.092,.084),((0,-.23,.007),.073,.071),((0,-.37,0),.059,.059),((0,-.42,0),.058,.058)],denim,'y',16);tb.finish()
  kn=root('Knee'+str(i),th,(0,-.407,0));kb=Builder(kn,'TrousersLower')
  kb.loft([((0,.035,0),.059,.059),((0,-.12,-.014),.065,.062),((0,-.23,-.008),.048,.049),((0,-.375,0),.043,.045)],denim,'y',16)
  kb.loft([((0,-.397,-.072),.048,.04),((0,-.398,-.035),.058,.048),((0,-.410,.06),.061,.041),((0,-.418,.132),.051,.031),((0,-.422,.156),.02,.017)],shoes,'z',14,.64);kb.box((0,-.442,.045),(.112,.025,.235),sole);kb.finish()
  sh=root('Shoulder'+str(i),hip,(s*.203,.49,0));sb=Builder(sh,'Sleeve')
  sb.loft([((0,.062,0),.065,.063),((s*.013,-.04,0),.072,.069),((s*.014,-.125,0),.061,.06),((s*.011,-.18,0),.057,.052)],cloth,'y',16)
  sb.loft([((s*.010,-.16,0),.044,.043),((s*.006,-.22,.001),.045,.041),((0,-.295,0),.037,.039)],skin,'y',14);sb.finish()
  el=root('Elbow'+str(i),sh,(0,-.285,0));eb=Builder(el,'Forearm')
  eb.loft([((0,.028,0),.038,.039),((0,-.08,.006),.042,.04),((0,-.175,.004),.032,.032),((0,-.215,0),.028,.029)],skin,'y',14)
  eb.ell((0,-.247,.006),(.037,.048,.020),skin,n=14,k=7)
  for j in range(4):eb.rod((-.025+j*.016,-.265,.011),(-.025+j*.016,-.303+(abs(j-1.5)*.007),.018),.008,skin,n=7)
  eb.rod((s*.028,-.238,.009),(s*.046,-.26,.022),.012,skin,n=8);eb.finish()
 return p
def bird():
 p=root('Pigeon');b=Builder(p,'FeatheredBody');fm=m('Pigeon plumage',0x737c81,.86);dark=m('Wing feathers',0x4c565e,.85);neck=m('Iridescent pigeon neck',0x4d6c60,.46,.14)
 b.ell((0,0,-.015),(.094,.088,.185),fm,n=18,k=9);b.ell((0,.058,.119),(.064,.078,.079),neck,n=14,k=8);b.ell((0,.106,.155),(.050,.047,.055),fm,n=14,k=8)
 b.rod((0,.097,.188),(0,.092,.237),.015,iron,n=8,r2=.001)
 for s in [-1,1]:b.ell((s*.041,.118,.18),(.008,.009,.009),hair,n=10,k=5);b.path([(s*.045,-.065,-.003),(s*.048,-.15,.035),(s*.070,-.157,.066)],.009,m('Bird feet',0x9c6d56),6)
 for j in range(7):b.ell((-.064+j*.021,-.005,-.201),(.018,.011,.125),dark,n=10,k=6)
 b.finish()
 for i,s in enumerate([-1,1]):
  w=root('Wing'+str(i),p,(s*.056,.01,-.01));wb=Builder(w,'Feathers')
  wb.ell((s*.12,0,0),(.153,.032,.107),fm,n=16,k=8)
  for j in range(8):
   x=s*(.14+j*.025);z=-.048-j*.012
   wb.ell((x,-.004,z),(.028,.013,.120-j*.006),dark,n=10,k=6)
  wb.finish()
 return p
export('people-wildlife',[person(),bird()])
def sneaker():
 p=root('CraftSneaker');b=Builder(p,'WovenSneaker')
 rows=[(-.392,.015,.07,.07),(-.36,.105,.155,.097),(-.29,.129,.18,.126),(-.19,.126,.17,.112),(-.07,.113,.137,.083),(.05,.123,.112,.058),(.16,.141,.102,.048),(.27,.146,.092,.040),(.35,.11,.080,.027),(.391,.012,.067,.011)]
 b.loft([((0,cy,z),rx,h) for z,rx,cy,h in rows],shoeUpper,'z',24,.78)
 b.loft([((0,.025,z),rx*1.06+.009,.036) for z,rx,cy,h in rows],sole,'z',24,.44)
 b.loft([((0,-.006,z),rx*1.045+.007,.014) for z,rx,cy,h in rows],char,'z',22,.46)
 b.ell((0,.278,-.215),(.083,.015,.084),iron,n=20,k=8);b.ell((0,.249,-.095),(.076,.039,.111),shoeUpper,n=20,k=9)
 for side in [-1,1]:
  b.path([(side*.10,.265,-.28),(side*.119,.235,-.17),(side*.11,.184,-.03),(side*.126,.13,.14),(side*.144,.09,.25)],.0055,stitch,8)
  # Hand stitch running embroidery reference, not a reproduction of any particular product.
  for i in range(23):
   z=-.30+i*.028;x=side*(.116+.016*sin(i*.17));b.rod((x,.077,z),(x,.083,z+.012),.0024,stitch,n=5)
  for i in range(6):
   z=-.125+i*.042;y=.264-i*.018;x=side*(.070+i*.008);b.ell((x,y,z),(.012,.007,.012),iron,n=10,k=5)
 for i in range(5):
  z=-.125+i*.042;y=.270-i*.018
  for s in [-1,1]:b.path([(s*(.073+i*.008),y,z),(0,y+.011,z+.02),(-s*(.079+i*.008),y-.013,z+.043)],.006,stitch,n=7)
 b.path([(0,.28,-.12),(-.061,.293,-.172),(-.038,.286,-.198),(0,.28,-.12),(.06,.294,-.172),(.039,.284,-.215),(0,.28,-.12)],.005,stitch,n=7)
 for i in range(10):
  for side in [-1,1]:b.box((side*.057,-.019,-.27+i*.060),(.096,.014,.026),char)
 b.finish();return p
def tree():
 p=root('RainTree');b=Builder(p,'OrganicTree')
 b.path([(0,0,0),(.035,.75,-.03),(-.025,1.45,.016),(.04,2.2,.018),(.06,3.25,0)],.13,bark,n=11)
 for i in range(11):
  t=i*2*pi/11;start=(.03,1.4+(i%5)*.22,0);end=(cos(t)*(1.1+(i%3)*.18),2.5+(i%4)*.24,sin(t)*(1.1+(i%3)*.18))
  b.rod(start,end,.065,bark,n=7,r2=.017)
  # many varied individual leaves as small lanceolate surfaces, distributed in branching clusters
  for j in range(52):
   x=end[0]+random.uniform(-.60,.60);y=end[1]+random.uniform(-.29,.41);z=end[2]+random.uniform(-.59,.59);length=random.uniform(.10,.23);angle=random.random()*2*pi;d=(cos(angle),sin(angle));a=(x-d[0]*length,y,z-d[1]*length);c=(x+d[0]*length,y+.06,z+d[1]*length);v1=(x-d[1]*.065,y+.035,z+d[0]*.065);v2=(x+d[1]*.056,y-.025,z-d[0]*.056);b.quad([a,v1,c,v2],leaf if j%3 else leaf2)
 b.finish();return p
def streetlamp():
 p=root('StreetLamp');b=Builder(p,'CastLamp')
 b.rod((0,0,0),(0,.29,0),.18,stone,n=12);b.rod((0,.24,0),(0,.69,0),.115,iron,n=14,r2=.078)
 b.rod((0,.67,0),(0,4.95,0),.072,iron,n=12,r2=.041);b.path([(0,4.95,0),(0,5.28,.1),(0,5.5,.4),(0,5.53,.9)],.043,iron,10)
 b.loft([((0,5.49,.78),.14,.085),((0,5.48,1.15),.23,.075),((0,5.45,1.52),.10,.045)],iron,'z',16,.66)
 b.ell((0,5.405,1.15),(.19,.031,.28),lamp,n=16,k=6);b.finish();return p
def bench():
 p=root('Bench');b=Builder(p,'StreetBench')
 for x in [-.78,.78]:
  b.path([(x,-.008,-.24),(x,.38,-.24),(x,.47,.25),(x,.01,.28)],.049,iron,8)
  b.path([(x,.47,-.24),(x,.81,-.29),(x,1.03,-.35)],.042,iron,8)
  b.path([(x,.47,.15),(x,.70,.15),(x,.70,-.27)],.039,iron,8)
 for z in [-.20,-.07,.06,.19]:b.box((0,.51,z),(2,.085,.105),wood)
 for i in range(4):b.box((0,.65+i*.105,-.28-i*.018),(1.96,.078,.07),wood)
 b.finish();return p
def vendor():
 p=root('VendorCart');b=Builder(p,'VendorCartDetails')
 b.box((0,.73,0),(2.5,.72,.95),wood);b.box((0,1.13,0),(2.8,.10,1.20),wood)
 for side in [-1,1]:
  wheel(p,'CartWheel'+str(side),(side*1.08,.31,0),.31,.11)
  for z in [-.44,.44]:b.rod((side*1.23,.92,z),(side*1.23,2.38,z),.037,iron)
 canopy=m('Weathered canvas',0x9b5a41,.91,0,'cloth')
 for i in range(10):
  x=-1.28+i*.285;b.loft([((x,2.36,-.77),.147,.035),((x,2.55,0),.147,.06),((x,2.36,.77),.147,.035)],canopy,'z',8,.5)
 for i in range(20):
  x=-1.06+(i%8)*.29;z=-.30+(i//8)*.29;b.ell((x,1.28,z),(.115,.103,.115),m('Fruit '+str(i%3),[0xb38b42,0x8a943d,0xa94d37][i%3]),n=10,k=6)
 b.finish();return p
def cafe_machine():
 p=root('EspressoMachine');b=Builder(p,'CafeEquipment')
 b.loft([((0,.36,-.35),.63,.32),((0,.40,-.22),.69,.38),((0,.42,.34),.69,.36),((0,.40,.38),.62,.31)],steel,'z',16,.50)
 b.box((0,.28,.39),(1.12,.39,.045),iron);b.box((0,.06,.50),(1.28,.095,.42),metal)
 for x in [-.34,.34]:
  b.rod((x,.46,.52),(x,.32,.52),.09,metal,n=16);b.rod((x,.38,.52),(x,.35,.82),.04,iron,n=8)
  b.path([(x+.17,.40,.41),(x+.22,.27,.51),(x+.21,.14,.52)],.021,steel)
  b.ell((x,.78,.40),(.054,.054,.022),lamp,n=14,k=7)
 for x in [-.42,-.14,.14,.42]:b.rod((x,.77,-.08),(x,.91,-.08),.11,paper,n=16,r2=.13)
 b.finish();return p
def chair():
 p=root('CafeChair');b=Builder(p,'CafeChairDetails')
 for x in [-.21,.21]:
  for z in [-.19,.19]:b.rod((x,0,z),(x*.88,.46,z*.88),.029,wood,n=8)
  b.path([(x,.43,-.18),(x,.72,-.24),(x,.91,-.25)],.034,wood)
 b.loft([((0,.42,-.235),.22,.045),((0,.43,.20),.235,.05)],wood,'z',16,.61)
 b.loft([((0,.66,-.24),.217,.035),((0,.89,-.25),.22,.05)],wood,'y',16,.59);b.finish();return p
def table():
 p=root('CafeTable');b=Builder(p,'CafeTableDetails')
 b.rod((0,.0,0),(0,.05,0),.35,iron,n=20);b.rod((0,.05,0),(0,.69,0),.07,iron,n=12,r2=.045);b.rod((0,.69,0),(0,.775,0),.69,wood,n=32)
 b.finish();return p
def display():
 p=root('ShoeDisplay');b=Builder(p,'ShowroomPlinth');b.loft([((0,.04,0),.58,.42),((0,.12,0),.60,.44),((0,.62,0),.50,.37),((0,1.16,0),.54,.40),((0,1.24,0),.61,.46)],m('Showroom walnut',0x76563e,.59,0,'wood'),'y',20,.56)
 b.rod((0,1.24,0),(0,1.28,0),.56,metal,n=32);b.finish();return p
def signboard():
 p=root('SignBoard');b=Builder(p,'SignFrame');b.box((0,0,0),(6.2,.82,.14),iron)
 for x in [-3.06,3.06]:b.box((x,0,.075),(.09,.82,.09),metal)
 for y in [-.38,.38]:b.box((0,y,.075),(6.2,.07,.09),metal)
 b.finish();return p
export('street-props',[tree(),streetlamp(),bench(),vendor(),cafe_machine(),chair(),table(),display(),signboard()])
export('sneaker',[sneaker()])
print('Finished original GLB assets',flush=True)
# Additional interiors: separately authored retail furniture, detailed stock and service items.
def retail_shelf():
 p=root('RetailShelf');b=Builder(p,'PowderCoatedRetailShelving')
 for x in [-1.40,1.40]:
  for z in [-.25,.25]:
   b.rod((x,.03,z),(x,2.40,z),.023,iron,n=8);b.rod((x,0,z),(x,.05,z),.047,metal,n=10)
 for y in [.25,.82,1.39,1.96]:
  b.box((0,y,0),(2.84,.065,.58),wood)
  for x in [-1.4,1.4]:b.path([(x,y-.16,-.25),(x,y-.035,.20)],.018,steel,n=6)
  b.box((0,y-.025,.295),(2.85,.045,.023),metal)
 b.finish();return p
def checkout():
 p=root('CheckoutCounter');b=Builder(p,'CustomRetailCounter')
 b.loft([((0,.03,0),1.76,.53),((0,.10,0),1.82,.55),((0,1.19,0),1.79,.54)],wood,'y',22,.35)
 for i in range(38):
  x=-1.67+i*.09;b.rod((x,.12,-.54),(x,1.14,-.54),.018,iron,n=6)
 b.loft([((0,1.18,0),1.89,.62),((0,1.30,0),1.89,.62)],white,'y',28,.40)
 b.rod((-.62,1.30,0),(-.62,1.48,.03),.048,iron,n=10)
 b.loft([((-.62,1.55,-.05),.29,.20),((-.62,1.55,.02),.29,.20)],black,'z',16,.4)
 b.box((-.62,1.55,-.07),(.49,.31,.015),glass);b.box((.65,1.34,-.23),(.26,.08,.34),black)
 for x in [.59,.65,.71]:
  for z in [-.33,-.26,-.19]:b.box((x,1.39,z),(.036,.017,.045),steel)
 b.finish();return p
def folded():
 p=root('FoldedGarment');b=Builder(p,'FoldedCotton')
 b.loft([((0,.06,-.23),.26,.041),((0,.07,-.13),.29,.06),((0,.07,.14),.29,.059),((0,.06,.23),.25,.039)],cloth,'z',16,.42)
 b.path([(-.23,.10,-.21),(-.22,.14,-.08),(-.20,.135,.18)],.008,stitch,6)
 b.path([(.23,.10,-.21),(.22,.14,-.08),(.20,.135,.18)],.008,stitch,6)
 b.ell((0,.133,-.11),(.072,.005,.041),char,n=12,k=5);b.finish();return p
def cup():
 p=root('CoffeeCup');b=Builder(p,'CeramicCupSaucer')
 b.rod((0,.002,0),(0,.017,0),.16,white,n=24,r2=.17)
 b.loft([((0,.024,0),.066,.066),((0,.08,0),.087,.087),((0,.19,0),.101,.101),((0,.196,0),.101,.101),((0,.195,0),.085,.085),((0,.042,0),.049,.049)],white,'y',24,1,False)
 b.rod((0,.145,0),(0,.150,0),.08,m('Espresso',0x6a3a22,.49),n=24)
 b.path([(.094,.166,0),(.152,.174,0),(.17,.137,0),(.155,.09,0),(.08,.066,0)],.016,white,8)
 b.finish();return p
def planter():
 p=root('MallPlanter');b=Builder(p,'StonePlanterAndLeafyPlant')
 b.loft([((0,.03,0),1.52,.94),((0,.12,0),1.58,.99),((0,.83,0),1.72,1.06),((0,.93,0),1.72,1.06),((0,.91,0),1.55,.90),((0,.40,0),1.44,.78)],white,'y',24,.48,False)
 b.loft([((0,.82,0),1.52,.87),((0,.87,0),1.52,.87)],bark,'y',24,.50)
 for i in range(12):
  a=i*pi*2/12;end=(cos(a)*.7,1.4+(i%4)*.16,sin(a)*.6);b.rod((0,.87,0),end,.016,bark,n=6)
  for k in range(3):
   x=end[0]*((k+1)/3);z=end[2]*((k+1)/3);y=1.0+(end[1]-1)*(k+1)/3
   b.ell((x,y,z),(.22,.088,.15),leaf if k%2 else leaf2,n=10,k=6)
 b.finish();return p
export('interior-props',[retail_shelf(),checkout(),folded(),cup(),planter()])
