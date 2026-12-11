/* =========================================================
   INDEX.JS — apenas a página inicial
   Carregar depois do script.js
   ========================================================= */

// Pega todos os botões "Adicionar ao carrinho" (são <button class="botão">)
var botoes = document.querySelectorAll("button.botão");

for (var i = 0; i < botoes.length; i++) {
    botoes[i].addEventListener("click", function () {
        // "this" é o botão que foi clicado; subimos até o card (.blocos)
        var card = this.closest(".blocos");
        var nome = card.querySelector(".nomehamburguer").textContent.trim();

        adicionarItem(nome);
    });
}
