import re
import os
import glob

pages_dir = os.path.join('src', 'pages')
files = glob.glob(os.path.join(pages_dir, '*.jsx'))

for file in files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()

    # Replace <!-- comment --> with {/* comment */}
    content = re.sub(r'<!--(.*?)-->', r'{/*\1*/}', content, flags=re.DOTALL)
    
    with open(file, 'w', encoding='utf-8') as f:
        f.write(content)
        
print("Fixed JSX comments.")
