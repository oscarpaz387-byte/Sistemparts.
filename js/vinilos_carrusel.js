const carouselImages = document.querySelector('.carousel-images');
const prevBtn = document.querySelector('.carousel-btn.prev-btn');
const nextBtn = document.querySelector('.carousel-btn.next-btn');
const currentColorSpan = document.getElementById('current-color');
const productCard = document.querySelector('[data-id="pp-vinilos"]');

// Buscamos todas las imágenes dentro de este carrusel
const images = carouselImages.querySelectorAll('img');
let index = 0;

nextBtn.addEventListener('click', () => {
    index++;
    // Si llega al final, regresa a la primera imagen
    if (index >= images.length) {
        index = 0;
    }
    updateCarousel();
});

prevBtn.addEventListener('click', () => {
    index--;
    // Si retrocede de la primera, va a la última imagen
    if (index < 0) {
        index = images.length - 1;
    }
    updateCarousel();
});

function updateCarousel() {
    // Esto mueve las imágenes de lado a lado
    const offset = -index * 100;
    carouselImages.style.transform = `translateX(${offset}%)`;
    
    // Actualizar el color actual y el nombre del producto
    const currentImg = images[index];
    const color = currentImg.getAttribute('data-color');
    currentColorSpan.textContent = color;
    
    // Actualizar el data-name del card para que el carrito muestre el color correcto
    productCard.setAttribute('data-name', `Vinilo Parchitos 125g color ${color}`);
    
    // Actualizar el data-id para que cada color sea un producto separado en el carrito
    productCard.setAttribute('data-id', `pp-vinilos-${color.toLowerCase()}`);
}