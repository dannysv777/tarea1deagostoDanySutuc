function procesarNumeros() {
    let sumaImpares = 0;
    let sumaPares = 0;
    let conteoPares = 0;

    while (true) {
        let entrada = prompt("Ingrese un número (0 para terminar):");
        let numero = parseInt(entrada);

        if (isNaN(numero)) {
            alert("⚠️ Ingrese un número válido.");
            continue;
        }

        if (numero === 0) break;

        if (numero % 2 === 0) {
            sumaPares += numero;
            conteoPares++;
        } else {
            sumaImpares += numero;
        }
    }

    let promedioPares = conteoPares > 0 ? (sumaPares / conteoPares).toFixed(2) : 0;

    document.getElementById("resultado").innerHTML =
        `<strong>Suma de impares:</strong> ${sumaImpares} <br>
         <strong>Promedio de pares:</strong> ${promedioPares}`;
}
