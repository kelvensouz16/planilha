function enviar(){
const dados = {
    nome: document.getElementById("nome").value,
    idade: document.getElementById("idade").value,
    curso: document.getElementById("curso").value
};
fetch("https://script.google.com/macros/s/AKfycbxN3jolVNeayvjbmAfL1Q-7mO9nC2EbhvZHznY26GCx5mWyDDQ6E_wGrAKN88w3j79CQw/exec", {
    method: "POST",
    body: JSON.stringify(dados)

    })
    .then(res => res.text())
    .then(resposta => {
        alert("Dados enviados!");
        console.log(resposta);
    });
    
}
