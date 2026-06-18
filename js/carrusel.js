const slider = document.querySelector('.slider');
const imagenes = document.querySelectorAll('.slider img');

let indice = 0;

function moverCarrusel() {
    indice++;

    if (indice >= imagenes.length) {
        indice = 0;
    }

    const desplazamiento = -indice * 50;
    slider.style.transform = `translateX(${desplazamiento}%)`;
}

// Cambia la imagen cada 3 segundos
setInterval(moverCarrusel, 3000);
