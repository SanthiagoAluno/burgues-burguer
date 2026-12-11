/* =========================================================
   INDEX.JS — apenas a página inicial
   Carregar depois do script.js
   ========================================================= */

var botoes = document.querySelectorAll("button.botão");

for (var i = 0; i < botoes.length; i++) {
    botoes[i].addEventListener("click", function () {

        var card = this.closest(".blocos");
        var nome = card.querySelector(".nomehamburguer").textContent.trim();

        adicionarItem(nome);
    });
}
