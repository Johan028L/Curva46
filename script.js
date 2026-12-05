// Cambia el color del enlace del menú al hacer clic.
const enlaces = document.querySelectorAll('nav a');

for (let i = 0; i < enlaces.length; i++) {
    enlaces[i].addEventListener('click', function () {
        for (let j = 0; j < enlaces.length; j++) {
            enlaces[j].classList.remove('activo');
        }

        enlaces[i].classList.add('activo');
    });
}
