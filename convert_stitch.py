import re, os, glob

INPUT_DIR = "stitch_screens"
OUTPUT_DIR = os.path.join("src", "pages")

# Map filenames to component names and route paths
SCREEN_MAP = {
    "SecureLoginOTP": {"component": "Login", "route": "/login"},
    "HomePage": {"component": "Home", "route": "/home"},
    "ShopCategories": {"component": "Categories", "route": "/categories"},
    "ProductDetails": {"component": "Product", "route": "/product"},
    "AIChatbot": {"component": "Chatbot", "route": "/chatbot"},
    "Checkout1": {"component": "Checkout", "route": "/checkout"},
    "ShoppingCart": {"component": "Cart", "route": "/cart"},
    "Checkout2": {"component": "Checkout2", "route": "/checkout2"},
    "WaitlistView": {"component": "Waitlist", "route": "/waitlist"},
    "DetailedOrderTracking": {"component": "Tracking", "route": "/tracking"},
    "OrderConfirmation": {"component": "OrderConfirmation", "route": "/order-confirmation"},
}

def extract_body(html):
    """Extract content between <body> and </body>"""
    m = re.search(r'<body[^>]*>(.*?)</body>', html, re.DOTALL)
    if m:
        return m.group(1).strip()
    return html

def extract_styles(html):
    """Extract <style> content from head"""
    styles = []
    for m in re.finditer(r'<style>(.*?)</style>', html, re.DOTALL):
        styles.append(m.group(1).strip())
    return styles

def html_to_jsx(html):
    """Convert HTML attributes to JSX"""
    # class -> className
    html = re.sub(r'\bclass=', 'className=', html)
    # for= -> htmlFor=
    html = re.sub(r'\bfor=', 'htmlFor=', html)
    # Convert style="..." inline styles to JSX objects
    def convert_inline_style(m):
        style_str = m.group(1)
        # Handle font-variation-settings specially
        if 'font-variation-settings' in style_str:
            return 'style={{ fontVariationSettings: "\'FILL\' 1" }}'
        # Handle background-image
        if 'background-image' in style_str:
            url_match = re.search(r"url\('([^']+)'\)", style_str)
            if url_match:
                return f'style={{{{ backgroundImage: "url(\'{url_match.group(1)}\')" }}}}'
        # Generic conversion
        props = []
        for prop in style_str.split(';'):
            prop = prop.strip()
            if not prop or ':' not in prop:
                continue
            key, val = prop.split(':', 1)
            key = key.strip()
            val = val.strip().strip('"').strip("'")
            # Convert kebab-case to camelCase
            parts = key.split('-')
            camel = parts[0] + ''.join(p.capitalize() for p in parts[1:])
            props.append(f'"{camel}": "{val}"')
        if props:
            return 'style={{ ' + ', '.join(props) + ' }}'
        return ''
    html = re.sub(r'style="([^"]*)"', convert_inline_style, html)
    # tabindex -> tabIndex
    html = re.sub(r'\btabindex=', 'tabIndex=', html)
    # autocomplete -> autoComplete
    html = re.sub(r'\bautocomplete=', 'autoComplete=', html)
    # autofocus -> autoFocus
    html = re.sub(r'\bautofocus=""', 'autoFocus={true}', html)
    html = re.sub(r'\bautofocus\b', 'autoFocus', html)
    # maxlength -> maxLength
    html = re.sub(r'\bmaxlength=', 'maxLength=', html)
    # disabled="" -> disabled
    html = re.sub(r'disabled=""', 'disabled={true}', html)
    # Convert <a> tags to <Link> (internal links only)
    html = re.sub(r'<a\s+([^>]*?)href="(#[^"]*)"', r'<Link \1to="\2"', html)
    html = re.sub(r'<a\s+([^>]*?)href="(/[^"]*)"', r'<Link \1to="\2"', html)
    html = html.replace('</a>', '</Link>')
    # Fix self-closing tags
    # Remove <style> blocks
    html = re.sub(r'<style>.*?</style>', '', html, flags=re.DOTALL)
    return html

def make_component(name, body_jsx, has_navigate=False):
    imports = ["import React from 'react';"]
    router_imports = []
    if '<Link ' in body_jsx:
        router_imports.append('Link')
    if has_navigate or 'navigate(' in body_jsx:
        router_imports.append('useNavigate')
    if router_imports:
        imports.append(f"import {{ {', '.join(router_imports)} }} from 'react-router-dom';")
    
    nav_line = ""
    if 'useNavigate' in str(router_imports):
        nav_line = "  const navigate = useNavigate();\n"
    
    return f"""{chr(10).join(imports)}

export default function {name}() {{
{nav_line}  return (
    <>
{body_jsx}
    </>
  );
}}
"""

os.makedirs(OUTPUT_DIR, exist_ok=True)
all_styles = []

for filename, info in SCREEN_MAP.items():
    filepath = os.path.join(INPUT_DIR, f"{filename}.html")
    if not os.path.exists(filepath):
        print(f"[SKIP] Missing: {filepath}")
        continue
    
    with open(filepath, 'r', encoding='utf-8') as f:
        html = f.read()
    
    # Extract styles
    styles = extract_styles(html)
    all_styles.extend(styles)
    
    # Extract body
    body = extract_body(html)
    
    # Convert to JSX
    jsx_body = html_to_jsx(body)
    
    # Build component
    component = make_component(info["component"], jsx_body)
    
    outpath = os.path.join(OUTPUT_DIR, f"{info['component']}.jsx")
    with open(outpath, 'w', encoding='utf-8') as f:
        f.write(component)
    
    print(f"[OK] {info['component']}.jsx ({len(component)} bytes)")

# Save collected styles
with open(os.path.join("src", "stitch_styles.css"), 'w', encoding='utf-8') as f:
    f.write("/* Auto-extracted from Stitch screens */\n")
    for s in all_styles:
        f.write(s + "\n\n")
print(f"\n[OK] Saved stitch_styles.css with {len(all_styles)} style blocks")
print("\nDone! All components converted.")
