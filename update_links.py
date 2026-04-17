import re
import os
import glob

pages_dir = os.path.join('src', 'pages')
files = glob.glob(os.path.join(pages_dir, '*.jsx'))

for file in files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()

    # Generic top nav links:
    # Shop -> /home
    # Categories -> /categories
    # Featured -> /product
    # Return to Shop -> /home
    
    # Try doing targeted replacements for known text inside links
    
    # Shop
    content = re.sub(r'<Link([^>]*)to="#"([^>]*)>Shop</Link>', r'<Link\1to="/home"\2>Shop</Link>', content)
    # Categories
    content = re.sub(r'<Link([^>]*)to="#"([^>]*)>Categories</Link>', r'<Link\1to="/categories"\2>Categories</Link>', content)
    # Featured
    content = re.sub(r'<Link([^>]*)to="#"([^>]*)>Featured</Link>', r'<Link\1to="/product"\2>Featured</Link>', content)
    
    # Navigation icons
    
    # Home
    content = re.sub(r'<Link([^>]*)to="#"([^>]*)>(\s*<span[^>]*>home</span>\s*<span[^>]*>Home</span>\s*)</Link>', r'<Link\1to="/home"\2>\3</Link>', content)
    # Search / Discover
    content = re.sub(r'<Link([^>]*)to="#"([^>]*)>(\s*<span[^>]*>search</span>\s*<span[^>]*>Search</span>\s*)</Link>', r'<Link\1to="/categories"\2>\3</Link>', content)
    content = re.sub(r'<Link([^>]*)to="#"([^>]*)>(\s*<span[^>]*>auto_awesome</span>\s*<span[^>]*>Discover</span>\s*)</Link>', r'<Link\1to="/categories"\2>\3</Link>', content)
    # Cart
    content = re.sub(r'<Link([^>]*)to="#"([^>]*)>(\s*<span[^>]*>shopping_cart</span>\s*<span[^>]*>Cart</span>\s*)</Link>', r'<Link\1to="/cart"\2>\3</Link>', content)
    # Orders
    content = re.sub(r'<Link([^>]*)to="#"([^>]*)>(\s*<span[^>]*>package_2</span>\s*<span[^>]*>Orders</span>\s*)</Link>', r'<Link\1to="/tracking"\2>\3</Link>', content)
    # Profile
    content = re.sub(r'<Link([^>]*)to="#"([^>]*)>(\s*<span[^>]*>person</span>\s*<span[^>]*>Profile</span>\s*)</Link>', r'<Link\1to="/chatbot"\2>\3</Link>', content)
    # Return to Shop
    content = re.sub(r'<Link([^>]*)to="#"([^>]*)>(\s*<span[^>]*>arrow_back</span>\s*Return to Shop\s*)</Link>', r'<Link\1to="/home"\2>\3</Link>', content)

    # Specifics
    # View Cart / Checkout
    content = re.sub(r'<Link([^>]*)to="#"([^>]*)>(.*Checkout.*)</Link>', r'<Link\1to="/checkout"\2>\3</Link>', content)
    
    with open(file, 'w', encoding='utf-8') as f:
        f.write(content)
        
print("Updated links in components.")
