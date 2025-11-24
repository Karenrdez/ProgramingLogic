let numero1 = parseFloat(prompt("Escribe el primer número:"));
let numero2 = parseFloat(prompt("Escribe el segundo número:"));
let numero3 = parseFloat(prompt("Escribe el tercer número:"));

/*Arreglo */
let numeros = [numero1, numero2, numero3];

/*Comparador de números iguales */
if (numero1 === numero2 && numero2 === numero3) {
    console.log("Los números son iguales:", numeros);
} else {
    // Orden de menor a mayor
    let menorAMayor = [...numeros].sort(function(a, b) {
        return a - b; /*Orden ascendente*/
    });
let menorAMayor = [...numeros].sort(function(a, b) {
        return a - b; /*esto ordena correctamente de menor a mayor*/
    });
console.log("De menor a mayor:", menorAMayor);
    /*Orden de mayor a menor*/
    let mayorAMenor = [...numeros].sort(function(a, b) {
        return b - a; /*menor a mayor*/
    });
    console.log("De menor a mayor:", menorAMayor);
}
