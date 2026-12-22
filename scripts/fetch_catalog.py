"""Fetch public official catalog thumbnails for the in-game showroom, with source URLs."""
from lxml import html
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
import json, re, subprocess
ROOT=Path(__file__).resolve().parents[1]
html_file=Path('/tmp/naawshop.html')
if not html_file.exists(): subprocess.run(['curl','-fsSL','https://wearnaaw.com/shop/','-o',str(html_file)],check=True)
catalog=html.fromstring(html_file.read_bytes())
products=[]
for img in catalog.xpath('//img[contains(@class,"attachment-woocommerce_thumbnail")]'):
    url=img.get('data-src') or img.get('src')
    if not url or not url.startswith('https://wearnaaw.com/'): continue
    p=img
    for _ in range(8):
        if p is None: break
        names=p.xpath('.//h2//a|.//h3//a')
        if len(names)==1: break
        p=p.getparent()
    if p is None or len(names)!=1: continue
    name=names[0].text_content().strip(); link=names[0].get('href')
    if any(a['name']==name for a in products):continue
    slug=re.sub(r'[^a-z0-9]+','-',name.lower()).strip('-')
    products.append(dict(name=name,link=link,slug=slug,source=url))
def fetch(p):
    fp=ROOT/'assets/naaw'/f"{p['slug']}.jpg"
    tmp=fp.with_suffix('.tmp')
    # Use official published image variant, resizing only to reduce download size.
    src=p['source']
    subprocess.run(['curl','-fLsS','--retry','1','--max-time','30',src,'-o',str(tmp)],check=True)
    im=Image.open(tmp).convert('RGB');im.thumbnail((600,600));im.save(fp,quality=86,optimize=True);tmp.unlink()
    p['photos']=[f"assets/naaw/{fp.name}"]
    return p
with ThreadPoolExecutor(max_workers=5) as e: products=list(e.map(fetch,products))
(ROOT/'src/catalog.js').write_text('export const catalog = '+json.dumps(products,ensure_ascii=False,indent=2)+';\n')
print(json.dumps(products,ensure_ascii=False,indent=2))
