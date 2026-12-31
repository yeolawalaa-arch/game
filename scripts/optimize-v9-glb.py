#!/usr/bin/env python3
'''Repack verified native V9 GLBs, shrinking only embedded texture images for browsers.
No vertex, skin, inverse bind, or animation buffers are modified. Input source remains unchanged.
Requires Pillow. Usage: python3 scripts/optimize-v9-glb.py /path/to/native/assets/v9_humans assets/people-v9
'''
import io,json,pathlib,struct,sys,hashlib
from PIL import Image
src,dst=map(pathlib.Path,sys.argv[1:]);dst.mkdir(parents=True,exist_ok=True)
for fp in sorted(src.glob('*.glb')):
 raw=fp.read_bytes();count,typ=struct.unpack_from('<II',raw,12);assert typ==0x4e4f534a
 j=json.loads(raw[20:20+count]);bc,bt=struct.unpack_from('<II',raw,20+count);assert bt==0x004e4942
 body=raw[28+count:28+count+bc]; patches={}; medium='medium' in fp.stem
 for img in j.get('images',[]):
  idx=img['bufferView'];v=j['bufferViews'][idx];o=v.get('byteOffset',0);source=body[o:o+v['byteLength']];im=Image.open(io.BytesIO(source));name=img.get('name','').lower();
  cap=(2048 if medium else 1024) if 'skin_' in name and 'rough' not in name else 768 if medium else 512
  if 'teeth' in name or 'eyebrow' in name or 'eyelash' in name:cap=256
  im.thumbnail((cap,cap),Image.Resampling.LANCZOS);out=io.BytesIO();
  if img.get('mimeType')=='image/jpeg':im.convert('RGB').save(out,'JPEG',quality=87 if medium else 82,optimize=True)
  else:im.save(out,'PNG',optimize=True)
  if len(out.getvalue())<len(source):patches[idx]=out.getvalue()
 data=bytearray()
 for i,v in enumerate(j['bufferViews']):
  o=v.get('byteOffset',0);old=body[o:o+v['byteLength']];b=patches.get(i,old)
  data.extend(b'\0'*((-len(data))%4));v['byteOffset']=len(data);v['byteLength']=len(b);data.extend(b)
 data.extend(b'\0'*((-len(data))%4));j['buffers'][0]['byteLength']=len(data);meta=json.dumps(j,separators=(',',':')).encode();meta+=b' '*((-len(meta))%4)
 total=12+8+len(meta)+8+len(data);out=struct.pack('<III',0x46546c67,2,total)+struct.pack('<II',len(meta),0x4e4f534a)+meta+struct.pack('<II',len(data),0x004e4942)+data
 (dst/fp.name).write_bytes(out);print(fp.name,len(raw),'->',len(out),hashlib.sha256(out).hexdigest())
