// Mude o número (v2, v3...) quando mudar a lista de arquivos abaixo
const NOME_CACHE = "burgues-v1";

// O essencial para o site abrir sem internet.
// As fotos do cardápio ficam de fora: são pesadas e entram no cache quando forem vistas.
const ARQUIVOS = [
    "./",
    "./index.html",
    "./cardapio.html",
    "./pedido.html",
    "./sobre.html",
    "./contato.html",
    "./manifest.json",
    "./assets/css/style.css",
    "./assets/css/index.css",
    "./assets/css/cardapio.css",
    "./assets/css/pedido.css",
    "./assets/css/sobre.css",
    "./assets/css/contato.css",
    "./assets/js/script.js",
    "./assets/js/index.js",
    "./assets/js/cardapio.js",
    "./assets/js/pedido.js",
    "./assets/images/logo-burgues-burguer.png",
    "./assets/images/icone-carrinho.png",
    "./assets/icons/icon-192.png",
    "./assets/icons/icon-512.png"
];

// 1. INSTALAÇÃO: guarda os arquivos essenciais
self.addEventListener("install", function (evento) {
    evento.waitUntil(
        caches.open(NOME_CACHE).then(function (cache) {
            return cache.addAll(ARQUIVOS);
        })
    );
});

// 2. ATIVAÇÃO: apaga as versões antigas do cache deste site
self.addEventListener("activate", function (evento) {
    evento.waitUntil(
        caches.keys().then(function (nomes) {
            return Promise.all(
                nomes
                    .filter(function (nome) {
                        return nome.startsWith("burgues-") && nome !== NOME_CACHE;
                    })
                    .map(function (nome) {
                        return caches.delete(nome);
                    })
            );
        })
    );
});

// 3. BUSCA: tenta a internet primeiro; se falhar, usa o cache
self.addEventListener("fetch", function (evento) {
    const pedido = evento.request;

    // Só cuida de leitura (GET) de arquivos do próprio site
    if (pedido.method !== "GET" || !pedido.url.startsWith(self.location.origin)) {
        return;
    }

    evento.respondWith(
        fetch(pedido)
            .then(function (resposta) {
                if (resposta.ok) {
                    const copia = resposta.clone();
                    evento.waitUntil(
                        caches.open(NOME_CACHE).then(function (cache) {
                            return cache.put(pedido, copia);
                        })
                    );
                }
                return resposta;
            })
            .catch(function () {
                return caches.match(pedido);
            })
    );
});
