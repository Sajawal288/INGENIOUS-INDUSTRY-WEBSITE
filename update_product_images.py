from pathlib import Path
import re

path = Path('app.js')
text = path.read_text(encoding='utf-8')
start = text.index('const PRODUCTS = [')
end = text.index('];\n\n/* ==========================================================================', start)
product_block = text[start:end]
objects = []
brace = 0
obj_start = None
for i, ch in enumerate(product_block):
    if ch == '{':
        brace += 1
        if brace == 1:
            obj_start = i
    elif ch == '}':
        if brace == 1 and obj_start is not None:
            objects.append(product_block[obj_start:i+1])
            obj_start = None
        brace -= 1
new_objs = []
for obj in objects:
    m = re.search(r'\bid:\s*"([^"]+)"', obj)
    if not m:
        new_objs.append(obj)
        continue
    prod_id = m.group(1)
    image1 = f'assets/products/{prod_id}-1.jpeg'
    image2 = f'assets/products/{prod_id}-2.jpeg'
    image3 = f'assets/products/{prod_id}-3.jpeg'
    images_block = f'        image: "{image1}",\n        images: [\n            "{image1}",\n            "{image2}",\n            "{image3}"\n        ],'
    if 'images:' in obj:
        # Replace both the image property and the existing images array to avoid duplicates
        obj = re.sub(r'image:\s*"[^"]+",\s*images:\s*\[[^\]]+\],', images_block, obj, flags=re.DOTALL, count=1)
    elif 'image:' in obj:
        obj = re.sub(r'image:\s*"[^"]+",', images_block, obj, count=1)
    else:
        obj = re.sub(r'(description:[^\n]+\n)(\s*)(specs:)', r'\1\2' + images_block + '\n\2\3', obj, count=1)
    new_objs.append(obj)
new_block = 'const PRODUCTS = [\n' + ',\n    '.join(new_objs) + '\n];'
text = text[:start] + new_block + text[end:]
text = text.replace('            const svgPath = generateGarmentSVG(p.category, p.attributes, mColor, aColor);\n            return `\n            <div class="featured-product-card" onclick="window.location.hash=\'#product?id=${p.id}\'">\n                <div class="featured-img-box">\n                    <span class="featured-badge badge-featured">Featured</span>\n                    <img src="${p.image ? p.image : svgPath}" alt="${p.name}">',
                 '            const productImage = p.images[0];\n            return `\n            <div class="featured-product-card" onclick="window.location.hash=\'#product?id=${p.id}\'">\n                <div class="featured-img-box">\n                    <span class="featured-badge badge-featured">Featured</span>\n                    <img src="${productImage}" alt="${p.name}">')
text = text.replace('            const svgPath = generateGarmentSVG(p.category, p.attributes, mColor, aColor);\n            return `\n            <div class="featured-product-card" onclick="window.location.hash=\'#product?id=${p.id}\'">\n                <div class="featured-img-box">\n                    <span class="featured-badge badge-new">New</span>\n                    <img src="${p.image ? p.image : svgPath}" alt="${p.name}">',
                 '            const productImage = p.images[0];\n            return `\n            <div class="featured-product-card" onclick="window.location.hash=\'#product?id=${p.id}\'">\n                <div class="featured-img-box">\n                    <span class="featured-badge badge-new">New</span>\n                    <img src="${productImage}" alt="${p.name}">')
text = text.replace('            const svgPath = generateGarmentSVG(product.category, product.attributes, mColor, aColor);\n            \n            return `\n                <div class="product-card">\n                    <a href="#product-detail?id=${product.id}" class="product-card-link"></a>\n                    <div class="product-img-box">\n                        <img src="${svgPath}" alt="${product.name}">',
                 '            const productImage = product.images[0];\n            \n            return `\n                <div class="product-card">\n                    <a href="#product-detail?id=${product.id}" class="product-card-link"></a>\n                    <div class="product-img-box">\n                        <img src="${productImage}" alt="${product.name}">')
text = text.replace('        const svgPath = generateGarmentSVG(product.category, product.attributes, mColor, aColor);\n        const images = product.images && product.images.length ? product.images : [product.image ? product.image : svgPath];\n        const productImage = images[0];',
                 '        const images = product.images;\n        const productImage = images[0];')
path.write_text(text, encoding='utf-8')
print('Updated app.js')
