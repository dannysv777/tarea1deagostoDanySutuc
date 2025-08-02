function calcularPromedio() {
    let suma = 0;

    for (let i = 1; i <= 4; i++) {
        let nota = parseFloat(prompt(`Ingrese la calificación ${i}:`));

        // Validar que sea número válido
        while (isNaN(nota) || nota < 0 || nota > 100) {
            nota = parseFloat(prompt(`❌ Calificación inválida. Ingrese de nuevo la calificación ${i}:`));
        }

        suma += nota;
    }

    let promedio = suma / 4;
    let mensaje = promedio >= 61
        ? `✅ Aprobado con promedio de ${promedio.toFixed(2)}`
        : `❌ Reprobado con promedio de ${promedio.toFixed(2)}`;

    document.getElementById("resultado").innerHTML = mensaje;
}
