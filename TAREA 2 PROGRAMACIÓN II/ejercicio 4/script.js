function calcularAumentos() {
    let totalAntiguos = 0;
    let totalNuevos = 0;

    while (true) {
        let entrada = prompt("Ingrese el sueldo del empleado (o -1 para terminar):");
        let sueldo = parseFloat(entrada);

        if (sueldo === -1) break;

        if (isNaN(sueldo) || sueldo < 0) {
            alert("⚠️ Ingrese un sueldo válido.");
            continue;
        }

        let aumento = 0;
        if (sueldo < 1000) {
            aumento = sueldo * 0.15;
        } else {
            aumento = sueldo * 0.12;
        }

        let nuevoSueldo = sueldo + aumento;

        alert(
            `💼 Sueldo actual: Q ${sueldo.toFixed(2)}\n` +
            `📈 Aumento: Q ${aumento.toFixed(2)}\n` +
            `💰 Nuevo sueldo: Q ${nuevoSueldo.toFixed(2)}`
        );

        totalAntiguos += sueldo;
        totalNuevos += nuevoSueldo;
    }

    // Mostrar totales en el HTML
    document.getElementById("sumaAntiguos").textContent = totalAntiguos.toFixed(2);
    document.getElementById("sumaNuevos").textContent = totalNuevos.toFixed(2);
}
