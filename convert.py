import os, re

files = ['splash.html', 'login.html', 'register.html']

for file in files:
    if not os.path.exists(file): continue
    with open(file, 'r', encoding='utf-8') as f: content = f.read()
    
    bm = re.search(r'<body[^>]*>(.*?)</body>', content, re.DOTALL | re.IGNORECASE)
    body = bm.group(1) if bm else content
    
    body = body.replace('class="', 'className="')
    body = re.sub(r'onclick="window.history.back\(\)"', 'onClick={() => navigate(-1)}', body)
    body = re.sub(r'onclick="window.location.href=\'(.+?)\'"', r'onClick={() => navigate("\1")}', body)
    body = re.sub(r'<a href="(/.*?)"', r'<Link to="\1"', body)
    body = body.replace('</a>', '</Link>')
    
    body = body.replace('style="font-variation-settings: \'FILL\' 1;"', 'style={{ fontVariationSettings: "\\\'FILL\\\' 1" }}')
    body = body.replace('style="font-variation-settings: \'FILL\' 0;"', 'style={{ fontVariationSettings: "\\\'FILL\\\' 0" }}')
    body = body.replace('style="clip-path: polygon(0 0, 100% 0, 100% 100%, 0% 100%);"', 'style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)" }}')
    
    body = re.sub(r'<!--.*?-->', '', body, flags=re.DOTALL)
    
    # Fix self-closing tags
    body = re.sub(r'(<(input|img|br|hr)[^>]*)(?<!/)>', r'\1 />', body)
    
    # Fix SVG specific
    body = body.replace('viewbox', 'viewBox')
    
    name = file.replace('.html', '').capitalize()
    
    comp = f'''import React from 'react';
import {{ Link, useNavigate }} from 'react-router-dom';

export default function {name}() {{
  const navigate = useNavigate();
  return (
    <>
      {body}
    </>
  );
}}
'''
    with open(f'src/pages/{name}.jsx', 'w', encoding='utf-8') as f:
        f.write(comp)
print("Conversion done.")
