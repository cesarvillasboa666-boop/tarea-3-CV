document.addEventListener('DOMContentLoaded', function() {
    const btnPage1 = document.getElementById('btn-page1');
    const btnPage3 = document.getElementById('btn-page3');

    // Mensaje de bienvenida y preguntar edad
    const userAge = prompt("¿Cuál es tu edad?");
    if (userAge > 20) {
        alert("Eres mayor de 20 años.");
    } else {
        alert("Eres menor de 20 años.");
    }

    // Navegación a otras páginas
    btnPage1.addEventListener('click', function() {
        window.location.href = 'index.html';
    });

    btnPage3.addEventListener('click', function() {
        window.location.href = 'pagina3.html';
    });
});