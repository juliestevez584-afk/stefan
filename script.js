function verificarRango() {
    let valor = parseInt(document.getElementById("inputValor").value);
    let mensaje = document.getElementById("mensaje");

    if (valor >= 100 && valor <= 300) {
        mensaje.textContent = `✅ El valor ${valor} está dentro del rango (100–300).`;
        mensaje.style.color = "green";
    } else {
        mensaje.textContent = `❌ El valor ${valor} está fuera del rango (100–300).`;
        mensaje.style.color = "red";
    }
}
