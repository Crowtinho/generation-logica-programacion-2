
const prompt = require('prompt-sync')();

let celcius =parseFloat (prompt('Ingresa el valor de la temperatura en grados celcius: '));

while(isNaN(celcius)){
    console.log("Debe ingresar un valor válido");
    
    celcius =parseFloat (prompt('Ingresa el valor de la temperatura en grados celcius: '));
}
console.log(`Hola, ${celcius}`);

let farenheit =(celcius * (9/5)) + 32;
let kelvin = celcius + 273.15

console.log(`La temperatura en grados kelvin es ${kelvin.toFixed(3)}`);
console.log(`La temperatura en grados farenheith es ${farenheit.toFixed(3)}`);
