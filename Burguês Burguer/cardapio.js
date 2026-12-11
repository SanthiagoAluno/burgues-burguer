/* =========================================================
   CARDAPIO.JS — apenas a página do cardápio
   Carregar depois do script.js
   ========================================================= */

// Pega todos os botões "Pedir"
var botoes = document.querySelectorAll(".botao-add");

for (var i = 0; i < botoes.length; i++) {
    botoes[i].addEventListener("click", function () {
        var card = this.closest(".blocos");
        var nome = card.querySelector(".nomehamburguer").textContent.trim();

      
        adicionarItem(nome);
    });
}
