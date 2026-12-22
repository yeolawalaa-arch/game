"""Download publicly displayed official product-gallery images, preserving provenance.
Local thumbnails and per-product JSON packs are used with no external tracking requests in game.
"""
from pathlib import Path
from lxml import html
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
import subprocess,json,base64,io,re
ROOT=Path(__file__).resolve().parents[1];data=ROOT/'src/catalog.js';products=json.loads(data.read_text().split('=',1)[1].rstrip().rstrip(';'))
def fetch_bytes(url,timeout=22):
 return subprocess.run(['curl','-fLsS','--max-time',str(timeout),url],stdout=subprocess.PIPE,stderr=subprocess.PIPE,check=True).stdout
def get(p):
 try:
  tree=html.fromstring(fetch_bytes(p['link']))
  entries=[];seen=set()
  for im in tree.xpath('//img[@data-large_image]'):
   source=im.get('data-large_image');url=im.get('src') or source
   if not source or not re.match(r'^https://(www\.)?wearnaaw\.com/',source) or source in seen:continue
   seen.add(source)
   if not url.startswith('https://wearnaaw.com/'):url=source
   if '130x' in url:url=source
   entries.append((source,url,im.get('alt') or p['name']))
  def image(e):
   source,url,alt=e
   for candidate in dict.fromkeys([url,source]):
    try:
     raw=fetch_bytes(candidate);img=Image.open(io.BytesIO(raw)).convert('RGB');img.thumbnail((640,640));buf=io.BytesIO();img.save(buf,format='JPEG',quality=81,optimize=True)
     return {'source':source,'alt':alt,'src':'data:image/jpeg;base64,'+base64.b64encode(buf.getvalue()).decode()}
    except Exception:pass
  with ThreadPoolExecutor(max_workers=3) as e:imgs=[x for x in e.map(image,entries) if x]
  if imgs:
   path='assets/naaw/gallery-'+p['slug']+'.json';(ROOT/path).write_text(json.dumps(imgs,ensure_ascii=False,separators=(',',':')));p['gallery']=path;p['galleryCount']=len(imgs);p['gallerySources']=[x['source'] for x in imgs]
  print(p['name'],len(imgs),'gallery photos',flush=True)
 except Exception as ex: print(p['name'],'gallery not available; listing thumbnail retained',str(ex)[:100],flush=True)
 return p
with ThreadPoolExecutor(max_workers=4) as e:products=list(e.map(get,products))
data.write_text('export const catalog = '+json.dumps(products,ensure_ascii=False,indent=2)+';\n')
print('gallery photos total',sum(p.get('galleryCount',0) for p in products),flush=True)
