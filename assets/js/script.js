/* =========================================================
   SCRIPT.JS — GLOBAL (carregar em TODAS as páginas, antes do JS da página)
   Combina com o style.css
   ========================================================= */

// ---------- CONFIGURAÇÕES ----------
// Troque pelo número real: 55 + DDD + número (só dígitos)
var WHATSAPP = "5531999999999";

// Preços dos hambúrgueres (a home não mostra o preço, então guardamos aqui)
var PRECOS = {
    "Hambúrguer artesanal": 42.9,
    "Bacon Supreme": 48.9,
    "Double Cheese": 46.9,
    "X-Bacon": 44.9,
    "X-Egg": 39.9,
    "Cheddar Bacon Duplo": 54.9,
    "X-Salada": 38.9,
    "Triple Cheese": 47.9,
    "X-Egg Bacon": 45.9,
    "Burguer Barbecue": 49.9,
    "Burguês Clássico": 36.9,
    "Crispy Chicken": 41.9,
    "Batata Frita": 24.9,
    "Onion Rings": 26.9,
    "Batata com Cheddar e Bacon": 32.9,
    "Nuggets": 28.9,
    "Refrigerante Lata": 9.0,
    "Suco Natural": 14.0,
    "Milkshake": 24.9,
    "Água Mineral": 6.0
};


// ---------- FUNÇÕES DO CARRINHO ----------

// Lê o carrinho salvo no navegador (se não tiver nada, devolve lista vazia)
function pegarCarrinho() {
    var texto = localStorage.getItem("carrinho");
    if (texto === null) {
        return [];
    }
    return JSON.parse(texto);
}

// Salva o carrinho no navegador
function salvarCarrinho(carrinho) {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    atualizarContador();
}

// Adiciona um hambúrguer (se já existe, aumenta a quantidade)
function adicionarItem(nome) {
    var carrinho = pegarCarrinho();
    var achou = false;

    for (var i = 0; i < carrinho.length; i++) {
        if (carrinho[i].nome === nome) {
            carrinho[i].quantidade = carrinho[i].quantidade + 1;
            achou = true;
        }
    }

    if (achou === false) {
        carrinho.push({ nome: nome, preco: PRECOS[nome], quantidade: 1 });
    }

    salvarCarrinho(carrinho);
    mostrarAviso(nome + " adicionado ao pedido!");
}

// Soma o valor total do carrinho
function calcularTotal(carrinho) {
    var total = 0;
    for (var i = 0; i < carrinho.length; i++) {
        total = total + carrinho[i].preco * carrinho[i].quantidade;
    }
    return total;
}

// Transforma 32.9 em "R$ 32,90"
function formatarMoeda(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",");
}


// ---------- MENU: mostra a quantidade de itens em "Pedido" ----------
function atualizarContador() {
    var link = document.querySelector('.menu a[href="pedido.html"]');
    if (link === null) {
        return;
    }

    var carrinho = pegarCarrinho();
    var quantidade = 0;
    for (var i = 0; i < carrinho.length; i++) {
        quantidade = quantidade + carrinho[i].quantidade;
    }

    if (quantidade > 0) {
        link.textContent = "Pedido (" + quantidade + ")";
    } else {
        link.textContent = "Pedido";
    }
}


// ---------- AVISO NA TELA (some sozinho depois de 2 segundos) ----------
function mostrarAviso(mensagem) {
    var aviso = document.getElementById("aviso");

    // Cria o aviso só na primeira vez
    if (aviso === null) {
        aviso = document.createElement("div");
        aviso.id = "aviso";
        aviso.style.position = "fixed";
        aviso.style.bottom = "24px";
        aviso.style.left = "50%";
        aviso.style.transform = "translateX(-50%)";
        aviso.style.background = "#4A2D20";
        aviso.style.color = "#fff9e9";
        aviso.style.padding = "14px 24px";
        aviso.style.borderRadius = "999px";
        aviso.style.fontWeight = "bold";
        aviso.style.zIndex = "999";
        document.body.appendChild(aviso);
    }

    aviso.textContent = mensagem;
    aviso.style.display = "block";

    setTimeout(function () {
        aviso.style.display = "none";
    }, 2000);
}


// ---------- BOTÕES "PEÇA POR WHATSAPP" DO CABEÇALHO ----------
function configurarWhatsapp() {
    var botoes = document.querySelectorAll(".botao-whatsapp");
    var mensagem = encodeURIComponent("Olá! Gostaria de fazer um pedido.");

    for (var i = 0; i < botoes.length; i++) {
        botoes[i].href = "https://wa.me/" + WHATSAPP + "?text=" + mensagem;
        botoes[i].target = "_blank";
    }
}


// ---------- RODA EM TODAS AS PÁGINAS ----------
atualizarContador();
configurarWhatsapp();


// ---------- APP INSTALÁVEL (PWA): registra o Service Worker ----------
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(function (erro) {
        console.log("Erro ao registrar o Service Worker:", erro);
    });
}


// ---------- MENU DE TRÊS RISCOS (aparece só no celular, pelo CSS) ----------
function criarMenuMobile() {
    var cabecalho = document.querySelector(".cabecalho");

    var botao = document.createElement("button");
    botao.type = "button";
    botao.className = "botao-menu";
    botao.setAttribute("aria-label", "Abrir ou fechar o menu");
    botao.setAttribute("aria-expanded", "false");
    botao.innerHTML = "<span></span><span></span><span></span>";

    cabecalho.appendChild(botao);
    cabecalho.classList.add("com-menu");

    botao.addEventListener("click", function () {
        var aberto = cabecalho.classList.toggle("aberto");
        botao.setAttribute("aria-expanded", aberto);
    });
}

criarMenuMobile();
