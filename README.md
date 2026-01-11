# 🤖 CyberHack: Protocolo Humanidade

![Status do Projeto](https://img.shields.io/badge/Status-Concluído-green)
![Linguagem](https://img.shields.io/badge/Linguagem-JavaScript-yellow)

## 📖 Sobre o Projeto

**CyberHack: Protocolo Humanidade** é uma releitura temática do clássico jogo de lógica "Número Secreto". Neste projeto, o jogador assume o papel de um hacker que precisa descobrir um código de segurança (um número aleatório entre 1 e 100) para desativar um sistema maligno de "Demônios Cibernéticos" e salvar a humanidade.

O diferencial deste projeto é a imersão visual e auditiva:
*   **Interface Reativa:** O ambiente muda de cor (vermelho para perigo, verde para sucesso) e altera o background conforme o estado do jogo.
*   **Acessibilidade/Imersão:** Utiliza a biblioteca `ResponsiveVoice` para narrar as dicas e o resultado final.
*   **Narrativa:** Mensagens de texto personalizadas que guiam o jogador através da missão.

## 🎮 Como Jogar

1.  Ao iniciar, o sistema apresentará a missão: descobrir o código secreto.
2.  Digite um número entre **1 e 100** no campo de entrada.
3.  Clique em "Chutar" (ou no botão correspondente).
4.  **Ouça e Leia:** O sistema dirá se o número secreto é maior ou menor que o seu chute.
5.  Ao acertar:
    *   O tema visual muda para verde (sucesso).
    *   Uma animação de vitória é exibida.
    *   O botão de "Novo Jogo" é habilitado.

## 🚀 Tecnologias Utilizadas

-   **HTML5**: Estrutura semântica da página.
-   **CSS3**: Estilização, animações e feedback visual (mudança de cores e background).
-   **JavaScript (ES6+)**: Lógica do jogo, manipulação do DOM e controle de fluxo.
-   **ResponsiveVoice**: API externa utilizada para síntese de voz (Text-to-Speech).

## 📂 Estrutura dos Arquivos

O projeto é composto principalmente pela lógica no arquivo `app.js`, que gerencia:
-   Geração de números pseudo-aleatórios.
-   Controle de tentativas.
-   Manipulação de elementos HTML (`querySelector`, `innerHTML`, `style`).
-   Reinicialização do estado do jogo.

## 💻 Trecho de Código em Destaque

A função abaixo demonstra como o jogo altera visualmente a interface para recompensar o jogador ao vencer, manipulando diretamente o CSS via JavaScript:

```javascript
if (chute == numeroSecreto) {
    // ... lógica de vitória
    document.body.style.backgroundImage = "url('img/Planeta.gif')";
    document.querySelector('.container').style.borderColor = '#18e818';
    // ... mais alterações de estilo
    responsiveVoice.speak(titulo, 'Brazilian Portuguese Female', {rate:1.2});
}
```

## 🔧 Como Executar

1.  Clone este repositório.
2.  Abra o arquivo `index.html` em seu navegador de preferência.
3.  Certifique-se de estar conectado à internet para que a biblioteca `ResponsiveVoice` funcione corretamente.

## 🤝 Contribuição

Sinta-se à vontade para fazer um fork do projeto e submeter Pull Requests. Sugestões de melhorias na narrativa ou na interface são bem-vindas!

---

<div align="center">
  <sub>Desenvolvido como parte do curso de Lógica de Programação da Alura.</sub>
</div>