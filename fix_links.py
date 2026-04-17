import os, glob, re

for filepath in glob.glob("src/pages/*.jsx"):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # We need to replace `<a ` with `<Link ` and `href=` with `to=`
    # So that it matches the `</Link>` tags we already created.
    # Note: `href="#"` will become `to="#"`
    
    # We will do this carefully with a regex that captures `<a ` and replaces it.
    new_content = re.sub(r'<a\s+([^>]*?)href=(["\'])(.*?)\2([^>]*?)>', r'<Link \1to="\3"\4>', content)
    
    # Also if there are any remaining `</a>` we should replace them with `</Link>` just in case
    new_content = new_content.replace('</a>', '</Link>')
    
    if new_content != content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Fixed {filepath}")
