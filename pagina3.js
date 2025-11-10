function multiply() {
    const num1 = parseFloat(prompt("Ingresa el primer número:"));
    const num2 = parseFloat(prompt("Ingresa el segundo número:"));
    alert(`El resultado de la multiplicación es: ${num1 * num2}`);
}

function exponent() {
    const num = parseFloat(prompt("Ingresa un número:"));
    alert(`El resultado de elevar al cuadrado es: ${num * num}`);
}

function subtract() {
    const num1 = parseFloat(prompt("Ingresa el primer número:"));
    const num2 = parseFloat(prompt("Ingresa el segundo número:"));
    alert(`El resultado de la resta es: ${num1 - num2}`);
}

document.addEventListener('DOMContentLoaded', function() {
    const btnPage1 = document.getElementById('btn-page1');
    const btnPage2 = document.getElementById('btn-page2');

    // Navegación a otras páginas
    btnPage1.addEventListener('click', function() {
        window.location.href = 'index.html';
    });

    btnPage2.addEventListener('click', function() {
        window.location.href = 'pagina2.html';
    });
});