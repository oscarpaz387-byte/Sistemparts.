document.addEventListener('DOMContentLoaded', () => {
  const whatsappNumber = '573157191930';
  const whatsappText = 'bienvenido a sistemparts a sus ordenes';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;

  const overlay = document.createElement('div');
  overlay.className = 'zoom-overlay';
  overlay.innerHTML = `
    <div class="zoom-overlay-bg"></div>
    <div class="zoom-overlay-content">
      <button type="button" class="zoom-overlay-close" aria-label="Cerrar zoom">×</button>
      <img src="" alt="Imagen ampliada" />
      <p class="zoom-overlay-caption"></p>
    </div>
  `;
  document.body.appendChild(overlay);

  const overlayBg = overlay.querySelector('.zoom-overlay-bg');
  const overlayContent = overlay.querySelector('.zoom-overlay-content');
  const overlayImage = overlay.querySelector('img');
  const overlayCaption = overlay.querySelector('.zoom-overlay-caption');
  const closeButton = overlay.querySelector('.zoom-overlay-close');

  function openZoom(img) {
    overlayImage.src = img.src;
    overlayImage.alt = img.alt || 'Imagen ampliada';
    overlayCaption.textContent = img.alt || '';
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeZoom() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  closeButton.addEventListener('click', closeZoom);
  overlayBg.addEventListener('click', closeZoom);
  overlay.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeZoom();
    }
  });

  function installZoom(selector) {
    const images = document.querySelectorAll(selector);
    images.forEach(img => {
      img.classList.add('zoomable');
      img.addEventListener('click', () => openZoom(img));
    });
  }

  installZoom('.product-card img');
  installZoom('.products-grid img');
  installZoom('.service-card img');
  installZoom('.carousel-images img');

  const whatsappButtons = document.querySelectorAll('.whatsapp-float');
  whatsappButtons.forEach(button => {
    button.setAttribute('href', whatsappUrl);
  });
});
