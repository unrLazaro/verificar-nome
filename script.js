const nomes =["Ana", "Bruno", "José", "Senai"];

function verificarNome() {
    let nomesDigitados = document.getElementById("nomeInput").value;
    let resultado = document.getElementById("resultado");

    resultado.innerHTML = "Foi"
    console.log(nomesDigitados)
    console.log("Conectou")

    if (nomesDigitados == "") {
        resultado.innerHTML = "Digite um nome";
        alert("Digite um nome")
    }

    console.log(nomes.includes("Ana"));
    if (nomes.includes(nomesDigitados)) {
        resultado.innerHTML = "Nome cadastrado"
    } else {
        resultado.innerHTML = "Nome não cadastrado"
    }

    document.getElementById("nomeInput").value = ""
}