import os
import re

html_files = [
    'index.html',
    'shop.html',
    'product.html',
    'cart.html',
    'checkout.html',
    'success.html'
]

new_nav = """            <nav class="nav-links">
                <a href="index.html" class="nav-link {home_active}">Home</a>
                <div class="dropdown">
                    <a href="shop.html" class="nav-link {shop_active}">Products <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="position:relative; top:1px;"><polyline points="6 9 12 15 18 9"></polyline></svg></a>
                    <div class="dropdown-menu">
                        <a href="shop.html?category=traditional">Traditional Gharara</a>
                        <a href="shop.html?category=classic">Classic Outfit</a>
                        <a href="shop.html?category=luxury">Luxury Dresses</a>
                    </div>
                </div>
                <div class="dropdown">
                    <a href="shop.html" class="nav-link">Collections <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="position:relative; top:1px;"><polyline points="6 9 12 15 18 9"></polyline></svg></a>
                    <div class="dropdown-menu">
                        <a href="shop.html?collection=new">New Arrivals</a>
                        <a href="shop.html?collection=best">Best Sellers</a>
                        <a href="shop.html?collection=sale">Sale</a>
                    </div>
                </div>
                <a href="#" class="nav-link">About Us</a>
            </nav>"""

pattern = re.compile(r'            <nav class="nav-links">.*?</nav>', re.DOTALL)

for file in html_files:
    filepath = os.path.join(r"e:\talha\e-commerce clone", file)
    if os.path.exists(filepath):
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()

        # Determine active state
        home_active = "active" if file == "index.html" else ""
        shop_active = "active" if file == "shop.html" else ""
        
        # Format the nav block
        custom_nav = new_nav.format(home_active=home_active, shop_active=shop_active)
        
        # Replace
        new_content = pattern.sub(custom_nav, content)
        
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {file}")
    else:
        print(f"File not found: {file}")
