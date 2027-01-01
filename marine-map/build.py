#!/usr/bin/env python3
"""Transform one bounded, sanitized OSM extract into local-metre map data and Godot-compatible OBJ.
Visual building heights/road widths are estimates unless tagged. No building interiors or live GPS navigation.
"""
import json,math,pathlib,re,hashlib,collections
P=pathlib.Path(__file__).resolve().parent
src=P/'data/marine-osm-extract.json'
d=json.loads(src.read_text()); bounds=d['bbox']; lon0=(bounds[0]+bounds[2])/2;lat0=(bounds[1]+bounds[3])/2
Rm=6371008.8;cos=math.cos(math.radians(lat0))
def proj(g): return [math.radians(g['lon']-lon0)*Rm*cos,math.radians(lat0-g['lat'])*Rm]
x0,z1=proj({'lon':bounds[0],'lat':bounds[1]}); x1,z0=proj({'lon':bounds[2],'lat':bounds[3]}); box=[x0,z0,x1,z1]
def roundp(p):return [round(i,4) for i in p]
def dist(a,b):return math.hypot(a[0]-b[0],a[1]-b[1])
def inbounds(p):return x0-1e-6<=p[0]<=x1+1e-6 and z0-1e-6<=p[1]<=z1+1e-6
# Liang-Barsky segment clipping, preserving OSM junction IDs for navigation.
def clip(a,b):
 dx,dz=b[0]-a[0],b[1]-a[1];u0,u1=0.,1.
 for p,q in ((-dx,a[0]-x0),(dx,x1-a[0]),(-dz,a[1]-z0),(dz,z1-a[1])):
  if abs(p)<1e-12:
   if q<0:return None
  else:
   t=q/p
   if p<0:u0=max(u0,t)
   else:u1=min(u1,t)
   if u0>u1:return None
 return [[a[0]+u0*dx,a[1]+u0*dz],[a[0]+u1*dx,a[1]+u1*dz],u0,u1]
def polyclip(poly):
 for ax,v,sgn in [(0,x0,1),(0,x1,-1),(1,z0,1),(1,z1,-1)]:
  result=[]
  for a,b in zip(poly,poly[1:]+poly[:1]):
   ain=(a[ax]-v)*sgn>=-1e-8;bin=(b[ax]-v)*sgn>=-1e-8
   if ain:result.append(a)
   if ain!=bin:
    t=(v-a[ax])/(b[ax]-a[ax]);result.append([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])])
  poly=result
  if not poly:break
 return poly
def centroid(poly):
 area=0.;x=z=0.
 for a,b in zip(poly,poly[1:]+poly[:1]):
  cross=a[0]*b[1]-b[0]*a[1];area+=cross;x+=(a[0]+b[0])*cross;z+=(a[1]+b[1])*cross
 return [x/(3*area),z/(3*area)] if abs(area)>1e-6 else [sum(p[0] for p in poly)/len(poly),sum(p[1] for p in poly)/len(poly)]
def num(v):
 m=re.fullmatch(r'\s*(\d+(?:\.\d+)?)\s*(?:m)?\s*',str(v));return float(m[1]) if m else None
road_defaults={'primary':12,'secondary':10,'tertiary':8,'residential':5.5,'unclassified':5.5,'living_street':4.5,'pedestrian':3.0,'footway':2.0,'path':1.5,'steps':1.8,'service':3.5}
roads=[];buildings=[];poi=[];coast=[];graph={};edges={};allowed=[]
# Exclude nonessential sensitive government building and residential/private-estate landmarks (public roads unaffected).
for e in d['elements']:
 t=e['tags'];n=t.get('name','');h=t.get('highway');g=e.get('geometry',[])
 if n in ('Mantralaya','Western Railways Headquarters'):continue
 if h:
  w=num(t.get('width'));lanes=num(t.get('lanes'));width=w if w and 0.8<=w<=30 else max(road_defaults[h],lanes*3.0) if lanes and 1<=lanes<=8 and h not in ('footway','path','steps') else road_defaults[h]
  width_source='OSM width' if w and 0.8<=w<=30 else 'estimated from lanes/class' if lanes and 1<=lanes<=8 else 'estimated from class'
  points=[proj(i) for i in g];ids=e.get('nodes',[]);segments=[]
  for i,(a,b) in enumerate(zip(points,points[1:])):
   c=clip(a,b)
   if not c or dist(c[0],c[1])<.03:continue
   pa,pb,u0,u1=c;pa,pb=roundp(pa),roundp(pb);ia=str(ids[i]) if u0<1e-7 else f'b{e["id"]}:{i}:a';ib=str(ids[i+1]) if u1>1-1e-7 else f'b{e["id"]}:{i}:b'
   segments.append([pa,pb]);
   # Service roads rendered but not used to route; no motor navigation/turn restriction claims.
   if h!='service':
    graph[ia]=pa;graph[ib]=pb;key=tuple(sorted([ia,ib]));length=dist(pa,pb)
    if key[0]!=key[1] and (key not in edges or edges[key][0]>length):edges[key]=(length,n or h)
  if segments:roads.append({'osm_id':e['id'],'name':n,'class':h,'width':round(width,2),'width_source':width_source,'segments':segments});allowed.append(e)
 elif t.get('natural')=='coastline':
  coastline=[proj(i) for i in g]
  # Clip a sea-side polygon made by appending a point far east/south; This coastline runs north to south with land east and sea west.
  o=math.floor(min(x0,min(p[0] for p in coastline)))-1000
  polygon=coastline+[[o,coastline[-1][1]],[o,coastline[0][1]]]
  coast=polyclip(polygon);allowed.append(e)
 elif e['type']=='way' and len(g)>=4 and g[0]==g[-1]:
  # Only public tourism/historical features and commercial/civic tagged footprints. The OSM building:levels value is not height.
  poly=polyclip([proj(i) for i in g[:-1]])
  if len(poly)<3:continue
  height=num(t.get('height'));levels=num(t.get('building:levels'));src_height='OSM height' if height else 'estimated from OSM levels' if levels else 'estimated default';height=height or (levels or 2)*3.3
  if height<.4 or height>100:continue
  if e['id']==107602114: src_height += '; station exterior only'
  if t.get('historic')=='memorial' and not t.get('building'):height=min(height,2.2);src_height='estimated memorial massing'
  buildings.append({'osm_id':e['id'],'name':n,'height':round(height,2),'height_source':src_height,'polygon':[roundp(a) for a in poly],'type':t.get('tourism',t.get('historic',t.get('building','public')))});allowed.append(e)
  if n and (t.get('historic') or t.get('tourism') in ['hotel','museum','attraction'] or t.get('building')=='train_station'):poi.append({'osm_id':e['id'],'osm_type':'way','name':n,'pos':roundp(centroid(poly)),'kind':t.get('tourism',t.get('historic',t.get('railway',t.get('amenity','public'))))})
 elif e['type']=='node' and 'name' in t and 'lat' in e and 'lon' in e:
  pt=proj(e)
  if inbounds(pt):poi.append({'osm_id':e['id'],'osm_type':'node','name':n,'pos':roundp(pt),'kind':t.get('tourism',t.get('historic',t.get('railway',t.get('amenity','public'))))});allowed.append(e)
# Dedup named monument plinth label; keep genuine central structure's geometry and use canonical label.
poi=[p for p in poi if p['osm_id'] not in (4260136290,13207029319)] # station polygon is canonical; avoid ambiguous duplicate nodes
# Compute largest connected component; nearest mapped node in that component for destinations.
adj=collections.defaultdict(list)
for (a,b),(w,n) in edges.items():adj[a].append(b);adj[b].append(a)
seen=set();components=[]
for root in graph:
 if root in seen:continue
 comp=[];stack=[root];seen.add(root)
 while stack:
  u=stack.pop();comp.append(u)
  for v in adj[u]:
   if v not in seen:seen.add(v);stack.append(v)
 components.append(comp)
main=max(components,key=len)
for p in poi:
 p['route_node']=min(main,key=lambda k:dist(graph[k],p['pos']));p['route_offset_m']=round(dist(graph[p['route_node']],p['pos']),1)
 # convert to approximate geographic location from projected position
 p['lat']=round(lat0-math.degrees(p['pos'][1]/Rm),7);p['lon']=round(lon0+math.degrees(p['pos'][0]/(Rm*cos)),7)
# Save the minimized source extract again: strip excluded feature names/metadata; source DB remains ODbL.
d['elements']=allowed;d['notes']='Filtered public road, coast, commercial and tourist landmark geometry; no address tags. Certain nonessential sensitive/office features excluded.'
src.write_text(json.dumps(d,ensure_ascii=False,separators=(',',':')))
geo={'title':'Marine Drive–Churchgate · Mumbai','district':'marine','start_id':40309557,'end_id':107602114,'bbox':bounds,'bounds_m':[round(i,4) for i in box],'origin':{'lat':lat0,'lon':lon0},'projection':'local equirectangular, IUGG mean Earth radius 6371008.8m. x east, z south, y up','timestamp':d['osm3s']['timestamp_osm_base'],'attribution':'© OpenStreetMap contributors','license':'ODbL 1.0 https://opendatacommons.org/licenses/odbl/1-0/','source_sha256':hashlib.sha256(src.read_bytes()).hexdigest(),'roads':roads,'buildings':buildings,'sea':[roundp(i) for i in coast],'poi':poi,'graph':{'nodes':graph,'edges':[[a,b,round(w,4),n] for (a,b),(w,n) in edges.items()],'components':[len(c) for c in sorted(components,key=len,reverse=True)],'main_component':main}}
(P/'data/marine-geo.json').write_text(json.dumps(geo,ensure_ascii=False,separators=(',',':')))
# Triangulate simple projected polygons, using ear removal. Return indices.
def signed(poly):return sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(poly,poly[1:]+poly[:1]))
def cross(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def triangles(poly):
 ids=list(range(len(poly)))
 if signed(poly)<0:ids.reverse()
 out=[]
 while len(ids)>3:
  found=False
  for j,b in enumerate(ids):
   a=ids[j-1];c=ids[(j+1)%len(ids)];pa,pb,pc=poly[a],poly[b],poly[c]
   if cross(pa,pb,pc)<=1e-8:continue
   if any(cross(pa,pb,poly[v])>1e-8 and cross(pb,pc,poly[v])>1e-8 and cross(pc,pa,poly[v])>1e-8 for v in ids if v not in (a,b,c)):continue
   out.append((a,b,c));del ids[j];found=True;break
  if not found:raise ValueError('Non-simple polygon encountered')
 if len(ids)==3:out.append(tuple(ids))
 return out
vertices=[];faces=[];materials={'ground':(.44,.43,.39),'sea':(.10,.42,.49),'road':(.16,.19,.21),'footpath':(.73,.65,.51),'building':(.77,.72,.63),'landmark':(.81,.64,.40)}
def mesh_poly(poly,lo,hi,mat):
 offset=len(vertices)+1;vertices.extend((p[0],hi,p[1]) for p in poly);faces.extend((mat,[offset+i for i in reversed(t)]) for t in triangles(poly))
 if hi-lo>.001:
  bottom=len(vertices)+1;vertices.extend((p[0],lo,p[1]) for p in poly)
  for j in range(len(poly)):
   k=(j+1)%len(poly);faces.append((mat,[bottom+j,bottom+k,offset+k,offset+j]))
mesh_poly([[x0,z0],[x1,z0],[x1,z1],[x0,z1]],-.02,0,'ground')
if len(coast)>2:mesh_poly(coast,-.01,.02,'sea')
for r in roads:
 for a,b in r['segments']:
  dx=b[0]-a[0];dz=b[1]-a[1];l=math.hypot(dx,dz);n=[-dz/l*r['width']/2,dx/l*r['width']/2];poly=[[a[0]+n[0],a[1]+n[1]],[b[0]+n[0],b[1]+n[1]],[b[0]-n[0],b[1]-n[1]],[a[0]-n[0],a[1]-n[1]]];poly=polyclip(poly)
  if len(poly)>=3:mesh_poly(poly,.03,.045,'footpath' if r['class'] in ('footway','path','steps','pedestrian') else 'road')
for b in buildings:mesh_poly(b['polygon'],0,b['height'],'landmark' if 'Churchgate' in b['name'] else 'building')
mesh_dir=P/'mesh';mesh_dir.mkdir(exist_ok=True)
(mesh_dir/'marine.mtl').write_text('\n'.join(f'newmtl {n}\nKd {c[0]} {c[1]} {c[2]}\nKa .18 .18 .18\nNs 10\n' for n,c in materials.items()))
with (mesh_dir/'marine.obj').open('w') as f:
 f.write('# © OpenStreetMap contributors; ODbL 1.0; visual estimates; x east, y up, z south, meters.\nmtllib marine.mtl\n')
 for v in vertices:f.write('v %.4f %.4f %.4f\n'%v)
 current=''
 for m,face in faces:
  if m!=current:f.write('usemtl '+m+'\n');current=m
  f.write('f '+' '.join(map(str,face))+'\n')
print('bounds in meters',geo['bounds_m'],'roads',len(roads),'segments',sum(len(r['segments']) for r in roads),'buildings',len(buildings),'POI',len(poi),'graph nodes/edges',len(graph),len(edges),'main component',len(main),'obj vertices/faces',len(vertices),len(faces),'sea polygon',len(coast))
