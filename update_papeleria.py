import os

# Actualizar papeleria.html
papeleria_path = r'c:\Users\Oscar\Desktop\sistemparts pagina web\index.html\papeleria.html'

with open(papeleria_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Agregar imagen al carrito
content = content.replace(
    '<h3>Carrito</h3>',
    '<h3><img src="../img/carrito-compras.png" alt="carrito" class="cart-icon"> Carrito</h3>'
)

with open(papeleria_path, 'w', encoding='utf-8') as f:
    f.write(content)

print('✓ papeleria.html actualizado con imagen del carrito')

# Actualizar papeleria.css
css_path = r'c:\Users\Oscar\Desktop\sistemparts pagina web\css\papeleria.css'

with open(css_path, 'r', encoding='utf-8') as f:
    css_content = f.read()

# Cambiar de 2 a 3 columnas y reducir carrito
new_css = """/* Estilos para la sección Papelería */
.products-grid{
  display:grid;
  grid-template-columns:repeat(3, 1fr);
  gap:18px;
  align-items:start;
}
.product-card{
  background:#fff;
  border:1px solid #e0e0e0;
  border-radius:8px;
  padding:12px;
  text-align:center;
  box-shadow:0 1px 3px rgba(0,0,0,0.04);
}
.product-card img{
  width:100%;
  height:150px;
  object-fit:cover;
  border-radius:4px;
}
.product-card h4{
  margin:10px 0 6px;
  font-size:1rem;
}
.product-card .price{
  color:#222;
  font-weight:600;
  margin-bottom:8px;
}
.product-card .add-to-cart{
  background:#007bff;
  color:#fff;
  border:none;
  padding:8px 12px;
  border-radius:5px;
  cursor:pointer;
}
.product-card .add-to-cart:hover{opacity:0.95}

.cart{
  margin-top:18px;
  padding:10px;
  border:1px solid #ddd;
  border-radius:8px;
  background:#fafafa;
  max-width:280px;
}
.cart h3{
  margin:0 0 8px;
  display:flex;
  align-items:center;
  gap:6px;
  font-size:0.95rem;
}
.cart-icon{
  width:24px;
  height:24px;
}
.cart ul{list-style:none;padding:0;margin:0 0 8px}
.cart li{display:flex;justify-content:space-between;align-items:center;padding:4px 0;border-bottom:1px dashed #eee;font-size:0.85rem}
.cart .remove-btn{background:transparent;border:none;color:#d00;cursor:pointer;font-size:0.75rem}
.cart-total{font-weight:700;margin-bottom:8px;font-size:0.9rem}
.whatsapp-btn{
  background:#25D366;
  color:#fff;
  border:none;
  padding:8px 10px;
  border-radius:6px;
  cursor:pointer;
  font-size:0.85rem;
  width:100%;
}

@media(min-width:900px){
  .papeleria-content{display:grid;grid-template-columns:1fr 280px;gap:20px}
  .cart{position:sticky;top:20px}
}

@media(max-width:1024px){
  .products-grid{grid-template-columns:repeat(2, 1fr)}
}

@media(max-width:599px){
  .products-grid{grid-template-columns:repeat(1, 1fr)}
}
"""

with open(css_path, 'w', encoding='utf-8') as f:
    f.write(new_css)

print('✓ papeleria.css actualizado con 3 columnas y carrito reducido')
