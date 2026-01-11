let listaDeNumerosSorteados = [];
let numeroLimite = 100;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;
let codigoHacking = parseInt(Math.random() * 1000000000000000000);


function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}
function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Salve a Humanidade dos Demônios Cibernéticos!');
    exibirTextoNaTela('p', `Complete o Código ${codigoHacking}___ para hackear e destruir o sistema maligno!`);
    exibirTextoNaTela('p2', `Escolha um número entre 1 e ${numeroLimite} para completar o código hacking!`);
}
exibirMensagemInicial();

function gerarNumeroAleatorio() { 
    let numeroEscolhido =  parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if (quantidadeDeElementosNaLista == numeroLimite) {
        listaDeNumerosSorteados = [];
    }
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        return numeroEscolhido;
    }
}

function verificarChute() {
    let chute = document.querySelector('input').value;
    let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
    let mensagemTentativas = (`você descobriu o código com ${tentativas} ${palavraTentativa}`);

    if (chute == numeroSecreto) {
        let titulo = 'Você salvou a humanidade!';
        document.querySelector('h1').innerHTML = titulo;
        document.querySelector('p').innerHTML = mensagemTentativas;
        let mensagemP2 = 'Parabéns humano, você não fez mais que a sua obrigação!';
        document.querySelector('p2').innerHTML = mensagemP2;
        responsiveVoice.speak(titulo, 'Brazilian Portuguese Female', {rate:1.2, onend: function() {
            responsiveVoice.speak(mensagemP2, 'Brazilian Portuguese Female', {rate:1.2});
        }});
        document.getElementById('reiniciar').removeAttribute('disabled');
        document.body.style.backgroundImage = "url('img/Planeta.gif')";
        document.querySelector('.container').style.borderColor = '#18e818';
        document.querySelector('.container').style.backgroundColor = '#094809a0';
        document.querySelector('.container__input').style.color = '#18e818';
        document.querySelector('.container__botao').style.backgroundColor = '#18e818';
        document.querySelectorAll('.skull-animation').forEach(img => img.style.display = 'none');
    } else {
        if (chute > numeroSecreto) {
            exibirTextoNaTela('p2', `Você errou, o código é menor que ${chute}`);
        } else {
            exibirTextoNaTela('p2', `Você errou, o código é maior que ${chute}`);
        }
        tentativas++;
        limparCampo();
    }
}    
function limparCampo() {
    let chute = document.querySelector('input');
    chute.value = '';
}
function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
    tentativas = 1;
    document.body.style.backgroundImage = "url('img/DevilSystem.gif')";
    document.querySelector('.container').style.borderColor = '#e81818';
    document.querySelector('.container').style.backgroundColor = '#480909a0';
    document.querySelector('.container__input').style.color = '#e81818';
    document.querySelector('.container__botao').style.backgroundColor = '#e81818';
    document.querySelectorAll('.skull-animation').forEach(img => img.style.display = 'block');
}