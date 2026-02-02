function calcularMedia() {
    let notas = [];

    for (let i = 1; i <= 4; i++) {
        let nota = parseFloat(prompt("Nota " + i + ":"));
        if (!isNaN(nota)) {
            notas.push(nota);
        }
    }

    let suma = notas.reduce((a, b) => a + b, 0);
    let media = suma / notas.length;

    alert("Media: " + media.toFixed(2));
}

