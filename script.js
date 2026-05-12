function enviar(){
const dados = {
    nome: document.getElementById("nome").value,
    idade: document.getElementById("idade").value,
    curso: document.getElementById("curso").value
};
fetch("???", {
    method: "POST",
    body: JSON.stringify(dados)

    })
    .then(res => res.text())
    .then(resposta => {
        alert("Dados enviados!");
        console.log(resposta);
    });
    
}