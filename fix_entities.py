import os, glob

for f in glob.glob('src/pages/*.jsx'):
    with open(f, 'r', encoding='utf-8') as fh:
        content = fh.read()
    content = content.replace('&amp;', '&')
    with open(f, 'w', encoding='utf-8') as fh:
        fh.write(content)
        
print("Fixed entities safely.")
