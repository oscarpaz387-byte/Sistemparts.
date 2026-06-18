const whatsappNumber = "573157191930";
let cart = [];

function formatMoney(v){return parseFloat(v).toFixed(2)}

function addToCartFromButton(btn){
  const card = btn.closest('.product-card');
  const id = card.dataset.id;
  const name = card.dataset.name;
  const price = parseFloat(card.dataset.price);
  addToCart({id,name,price});
}

function addToCart(item){
  const existing = cart.find(i=>i.id===item.id);
  if(existing) existing.qty++;
  else cart.push({...item,qty:1});
  updateCartUI();
}

function removeFromCart(id){
  cart = cart.filter(i=>i.id!==id);
  updateCartUI();
}

function updateCartUI(){
  const list = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  if(!list) return;
  list.innerHTML = '';
  let total = 0;
  cart.forEach(i=>{
    total += i.price * i.qty;
    const li = document.createElement('li');
    li.textContent = `${i.name} x${i.qty} - $${formatMoney(i.price*i.qty)}`;
    const btn = document.createElement('button');
    btn.className = 'remove-btn';
    btn.textContent = 'Eliminar';
    btn.addEventListener('click', ()=> removeFromCart(i.id));
    li.appendChild(btn);
    list.appendChild(li);
  });
  totalEl.textContent = formatMoney(total);
}

function generateWhatsAppOrder(){
  if(cart.length===0){alert('El carrito está vacío');return}
  let lines = ['Pedido desde SystemParts:'];
  cart.forEach(i=> lines.push(`${i.name} x${i.qty} - $${formatMoney(i.price*i.qty)}`));
  lines.push(`Total: $${formatMoney(cart.reduce((s,i)=>s+i.price*i.qty,0))}`);
  const text = lines.join('\n');
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  window.open(url,'_blank');
}

function showProductView(viewId){
  const views = document.querySelectorAll('.product-view');
  const links = document.querySelectorAll('.category-link[data-product-view]');

  views.forEach(view => {
    view.classList.toggle('active', view.id === viewId);
  });

  links.forEach(link => {
    link.classList.toggle('active', link.dataset.productView === viewId);
  });
}

document.addEventListener('DOMContentLoaded', ()=>{
  document.querySelectorAll('.add-to-cart').forEach(btn=>btn.addEventListener('click', ()=>addToCartFromButton(btn)));
  document.querySelectorAll('.category-link[data-product-view]').forEach(link=>{
    link.addEventListener('click', event=>{
      event.preventDefault();
      showProductView(link.dataset.productView);
    });
  });
  const initialViews = {
    '#papeles-cartulinas': 'papeles-cartulinas',
    '#papeles-sobres': 'papeles-sobres'
  };
  const initialView = initialViews[window.location.hash] || 'ver-todo';
  showProductView(initialView);
  const wbtn = document.getElementById('whatsapp-order');
  if(wbtn) wbtn.addEventListener('click', generateWhatsAppOrder);
  updateCartUI();
});
