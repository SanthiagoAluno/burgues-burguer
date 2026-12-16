/* =========================================================
   PEDIDO.JS — apenas a página de pedido
   Carregar depois do script.js
   ========================================================= */

var resumo = document.getElementById("resumoPedido");
var campoTroco = document.getElementById("troco").closest(".campo");
var campoTelefone = document.getElementById("telefone");
var botaoConfirmar = document.getElementById("confirmarPedido");


// ---------- 1. RESUMO DO PEDIDO ----------
function mostrarResumo() {
    var carrinho = pegarCarrinho();

    if (carrinho.length === 0) {
        resumo.innerHTML = '<p class="descricao">Seu pedido está vazio. <a href="cardapio.html">Ver cardápio</a></p>';
        return;
    }

    var html = '<div class="lista-pedido">';
    for (var i = 0; i < carrinho.length; i++) {
        var item = carrinho[i];
        var tituloMenos = item.quantidade === 1 ? "Remover " + item.nome : "Diminuir quantidade de " + item.nome;

        html = html +
            '<div class="item-pedido">' +
                '<div class="item-info">' +
                    '<span class="item-nome">' + item.nome + '</span>' +
                    '<span class="item-unitario">' + formatarMoeda(item.preco) + ' cada</span>' +
                '</div>' +
                '<div class="item-controle">' +
                    '<button type="button" class="menos" data-posicao="' + i + '" aria-label="' + tituloMenos + '" title="' + tituloMenos + '">−</button>' +
                    '<span class="item-qtd">' + item.quantidade + '</span>' +
                    '<button type="button" class="mais" data-posicao="' + i + '" aria-label="Aumentar quantidade de ' + item.nome + '" title="Aumentar quantidade">+</button>' +
                '</div>' +
                '<span class="item-subtotal">' + formatarMoeda(item.preco * item.quantidade) + '</span>' +
            '</div>';
    }
    html = html + '</div>';
    html = html +
        '<div class="total-pedido">' +
            '<span>Total</span>' +
            '<strong>' + formatarMoeda(calcularTotal(carrinho)) + '</strong>' +
        '</div>';
    resumo.innerHTML = html;

    // Liga os botões + e - que acabamos de criar
    var botoesMais = resumo.querySelectorAll(".mais");
    var botoesMenos = resumo.querySelectorAll(".menos");

    for (var j = 0; j < botoesMais.length; j++) {
        botoesMais[j].addEventListener("click", function () {
            mudarQuantidade(this.dataset.posicao, 1);
        });
        botoesMenos[j].addEventListener("click", function () {
            mudarQuantidade(this.dataset.posicao, -1);
        });
    }
}

// Soma (+1) ou subtrai (-1) da quantidade; se chegar em 0, remove o item
function mudarQuantidade(posicao, mudanca) {
    var carrinho = pegarCarrinho();
    carrinho[posicao].quantidade = carrinho[posicao].quantidade + mudanca;

    if (carrinho[posicao].quantidade <= 0) {
        carrinho.splice(posicao, 1); // remove da lista
    }

    salvarCarrinho(carrinho);
    mostrarResumo();
}


// ---------- 2. TROCO: só aparece se escolher Dinheiro ----------
function verificarTroco() {
    var escolhido = document.querySelector('input[name="pagamento"]:checked');

    if (escolhido !== null && escolhido.value === "dinheiro") {
        campoTroco.style.display = "flex";
    } else {
        campoTroco.style.display = "none";
    }
}

var opcoes = document.querySelectorAll('input[name="pagamento"]');
for (var i = 0; i < opcoes.length; i++) {
    opcoes[i].addEventListener("change", verificarTroco);
}


// ---------- 3. MÁSCARA DO TELEFONE: (31) 99999-9999 ----------
campoTelefone.addEventListener("input", function () {
    var numeros = campoTelefone.value.replace(/\D/g, ""); // tira o que não é número
    numeros = numeros.slice(0, 11);                       // no máximo 11 dígitos

    if (numeros.length > 7) {
        campoTelefone.value = "(" + numeros.slice(0, 2) + ") " + numeros.slice(2, 7) + "-" + numeros.slice(7);
    } else if (numeros.length > 2) {
        campoTelefone.value = "(" + numeros.slice(0, 2) + ") " + numeros.slice(2);
    } else {
        campoTelefone.value = numeros;
    }
});


// ---------- 4. CONFIRMAR O PEDIDO ----------
botaoConfirmar.addEventListener("click", function () {
    var carrinho = pegarCarrinho();

    if (carrinho.length === 0) {
        alert("Adicione pelo menos um item ao pedido.");
        return;
    }

    var nome = document.getElementById("nome").value.trim();
    var telefone = campoTelefone.value.trim();
    var numero = document.getElementById("numero").value.trim();
    var rua = document.getElementById("rua").value.trim();
    var bairro = document.getElementById("bairro").value.trim();
    var complemento = document.getElementById("complemento").value.trim();
    var troco = document.getElementById("troco").value.trim();
    var pagamento = document.querySelector('input[name="pagamento"]:checked');

    // Validação simples
    if (nome === "" || telefone === "" || numero === "" || rua === "" || bairro === "") {
        alert("Preencha nome, telefone e endereço.");
        return;
    }
    if (pagamento === null) {
        alert("Escolha a forma de pagamento.");
        return;
    }

    // Monta a mensagem do WhatsApp
    var mensagem = "*NOVO PEDIDO - Burguês Burguer*\n\n";

    for (var i = 0; i < carrinho.length; i++) {
        mensagem = mensagem + carrinho[i].quantidade + "x " + carrinho[i].nome + "\n";
    }

    mensagem = mensagem + "\n*Total:* " + formatarMoeda(calcularTotal(carrinho));
    mensagem = mensagem + "\n\n*Cliente:* " + nome;
    mensagem = mensagem + "\n*Telefone:* " + telefone;
    mensagem = mensagem + "\n*Endereço:* " + rua + ", " + numero + " - " + bairro;

    if (complemento !== "") {
        mensagem = mensagem + "\n*Complemento:* " + complemento;
    }

    mensagem = mensagem + "\n*Pagamento:* " + pagamento.value;

    if (pagamento.value === "dinheiro" && troco !== "") {
        mensagem = mensagem + "\n*Troco para:* " + troco;
    }

    // Abre o WhatsApp com a mensagem pronta
    var link = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensagem);
    window.open(link, "_blank");

    // Limpa o carrinho
    localStorage.removeItem("carrinho");
    atualizarContador();
    mostrarResumo();
});


// ---------- RODA AO ABRIR A PÁGINA ----------
mostrarResumo();
verificarTroco();
