#!/usr/bin/env python3
"""Cache verified paper figures for offline hosting; run from any directory."""
import json, re, urllib.request, pathlib
root=pathlib.Path(__file__).resolve().parent
records=json.loads((root/'figure-sources.json').read_text())
page=root/'index.html'
html=page.read_text(encoding='utf-8')
def image_ext(data):
    if data.startswith(b'\x89PNG\r\n\x1a\n'): return '.png'
    if data.startswith(b'\xff\xd8\xff'): return '.jpg'
    if data.startswith(b'RIFF') and data[8:12]==b'WEBP': return '.webp'
    if data.startswith((b'GIF87a',b'GIF89a')): return '.gif'
    return None
for rec in records:
    if not rec['online_source']: continue
    key=rec['key']
    try:
        request=urllib.request.Request(rec['online_source'],headers={'User-Agent':'Mozilla/5.0 (academic homepage figure cache)'})
        with urllib.request.urlopen(request,timeout=20) as response: data=response.read(25*1024*1024+1)
        ext=image_ext(data)
        if not ext or len(data)>25*1024*1024: raise ValueError('Response is not a supported image or exceeds 25 MB')
        target=f'assets/covers/{key}-original{ext}'
        (root/target).write_bytes(data)
        def replace(m):
            tag=m.group(0)
            if f'data-figure-key="{key}"' not in tag: return tag
            tag=re.sub(r'(?<![\w-])src="[^"]*"',f'src="{target}"',tag,count=1)
            tag=re.sub(r'\sdata-original-src="[^"]*"','',tag)
            return tag
        html=re.sub(r'<img\b[^>]*>',replace,html)
        print('Cached:',key,target)
    except Exception as exc: print('Kept fallback:',key,exc)
page.write_text(html,encoding='utf-8')
print('Finished. Open index.html to verify the locally cached figures.')
