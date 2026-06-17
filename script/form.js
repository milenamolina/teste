function enviarDadosForm(event){
    event.preventDefault();
    let nome = document.getElementById("ipNome").value;
    let email = document.getElementById("ipEmail").value;
    let dtPrevista = document.getElementById("ipDtPrevista").value;
   
    let partes = dtPrevista.split("-");
    let data = new Date(partes[0], partes[1]-1,partes[2]);
    let dataFormatada= data.toLocaleDateString("pt-BR");
    let mensagem = document.getElementById("Mensagem").value;

  
    let destino = document.getElementById("Destino").value;
    let retorno = "Olá, " + nome + ", confira os dados informados: ";

    document.getElementById("resposta").innerText=retorno;
    document.getElementById("pNome").innerText= "Nome: " + nome;
    document.getElementById("pEmail").innerText= "Email: " + email;
    document.getElementById("pData").innerText= "Data Prevista: " + dataFormatada;
    document.getElementById("pDestino").innerText= "Destino: " + destino;
    document.getElementById("pMensagem").innerText= "Mensagem: " + mensagem;
    document.getElementById("btnConfirmar").style.display = "block";
}
function confirmarDados() {
    window.location.href = "formulario.html";
}