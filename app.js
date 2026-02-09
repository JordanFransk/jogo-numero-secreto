let listaNumeros=[];
let numeroSecreto= gerarNumeroAleatorio();
let tentativas= 1;

function exibirTextoNaTela(tag,texto){
    campo = document.querySelector(tag);
    campo.innerHTML=texto;
}

function exibirMensagemInicial(){
    exibirTextoNaTela('h1','Jogo do número secreto');
    exibirTextoNaTela('p','Escolha um número de 1 a 10');

}

exibirMensagemInicial();

function gerarNumeroAleatorio(){
    let numeroGerado = parseInt(Math.random()*10+1);
    let quantidadeDeElementosNaLista = listaNumeros.length;

    if(quantidadeDeElementosNaLista==10){
        listaNumeros=[];
    }
    if(listaNumeros.includes(numeroGerado)){
        return gerarNumeroAleatorio();
    }else{
        listaNumeros.push(numeroGerado);
        console.log(listaNumeros);
        return numeroGerado;
    }
 
}

function verificarChute(){
    let chute = document.querySelector('input').value;
    if(chute==numeroSecreto){
        let palavraTentativa = tentativas>1? 'tentativas':'tentativa';
        let mensagemTentativas = `Você acertou com ${tentativas} ${palavraTentativa}!`;
        exibirTextoNaTela('h1','Parabéns!');
        exibirTextoNaTela('p',mensagemTentativas)
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
        tentativas++
        limparCampo()
        if(chute>numeroSecreto){
            exibirTextoNaTela('p','O número secreto é menor');
        }else{
            exibirTextoNaTela('p','O número secreto é maior');
        }
    }
}

function limparCampo(){
    chute=document.querySelector('input');
    chute.value='';
}

function novoJogo(){
    tentativas=1;
    limparCampo();
    exibirMensagemInicial();
    numeroSecreto=gerarNumeroAleatorio();
    document.getElementById('reiniciar').setAttribute('disabled',true);
}