// Funcion para hacer el string number
function parseNumberFromString(str) {
if (typeof str !== 'string') return NaN;
const cleaned = str.trim().replace(',', '.'); // aceptar coma decimal y quito espacios
const match = cleaned.match(/[-+]?\d*\.?\d+(?:[eE][-+]?\d+)?/);
if (!match) return NaN;
return Number(match[0]);
}

// Verificacion de numero
function isValidNumber(n) {
return typeof n === 'number' && isFinite(n);
}


// Calculos de conversion
function celsiusToKelvin(c) {
return c + 273.15;
}
function celsiusToFahrenheit(c) {
return (c * 9) / 5 + 32;
}


// Mostrar resultado en DOM
function showResults(c, k, f) {
const out = document.getElementById('results');
out.innerHTML = '';
const lines = [];
lines.push(`<strong>Entrada (°C):</strong> ${c}`);
lines.push(`<strong>Grados Kelvin:</strong> ${k}`);
lines.push(`<strong>Grados Fahrenheit:</strong> ${f}`);
out.innerHTML = lines.map(l => `<div>${l}</div>`).join('');


// Resultados en consola
console.log('Entrada (°C):', c);

console.log('Grados Kelvin:', k);

console.log('Grados Fahrenheit:', f);
}
document.getElementById('btnConvert').addEventListener('click', function () {
const ta = document.getElementById('inputTemp');
const raw = ta.value;
const n = parseNumberFromString(raw);


if (!isValidNumber(n)) {
// Si no es válido, avisamos y abrimos un prompt para volver a solicitar (según requisito)
alert('No ingresaste un número válido en el textarea. Intentalo nuevamente.');

// colocar el valor válido en el textarea para visibilidad
ta.value = String(fromPrompt);
computeAndShow(fromPrompt);
return;
}


computeAndShow(n);
});


document.getElementById('btnUsePrompt').addEventListener('click', function () {
const fromPrompt = requestViaPromptUntilValid('Ingresa la temperatura en °C (número):');
if (fromPrompt === null) {
document.getElementById('results').innerHTML = '<div class="error">Operación cancelada por el usuario.</div>';
return;
}
document.getElementById('inputTemp').value = String(fromPrompt);
computeAndShow(fromPrompt);
});


function computeAndShow(celsiusValue) {
const c = Number(celsiusValue);
const kRaw = celsiusToKelvin(c);
const fRaw = celsiusToFahrenheit(c);

const k = Math.round((kRaw + Number.EPSILON) * 100) / 100; // 2 decimales
const f = Math.round((fRaw + Number.EPSILON) * 100) / 100; // 2 decimales


showResults(c, k, f);
}

