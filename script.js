document.addEventListener('DOMContentLoaded', function() {
    const btnPage2 = document.getElementById('btn-page2');
    const btnPage3 = document.getElementById('btn-page3');

    // Mensaje de bienvenida y preguntar nombre
    const userName = prompt("¿Cuál es tu nombre?");
    alert(`¡Bienvenido, ${userName}!`);

    const container = document.querySelector('.container');
    const welcomeMessage = document.createElement('p');
    welcomeMessage.innerText = `Hola, ${userName} ¡Espero que disfrutes la página!`;
    container.appendChild(welcomeMessage);

    // Navegación a otras páginas
    btnPage2.addEventListener('click', function() {
        window.location.href = 'pagina2.html';
    });

    btnPage3.addEventListener('click', function() {
        window.location.href = 'pagina3.html';
    });
});