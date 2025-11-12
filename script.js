const boton = document.getElementById('botonColor');

boton.addEventListener('click', function() {
    const colores = ['#FF5733', '#33FFBD', '#335BFF', '#FF33EC', '#33FF57'];
    const colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
    document.body.style.backgroundColor = colorAleatorio;
});
