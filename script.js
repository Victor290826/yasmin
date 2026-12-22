const DATA_CORRETA = "06/12/26"; 
const data_CORRETA = "06/12/2026"
const visor = document.getElementById("visor");
const botoesNumericos = document.querySelectorAll(".btn-num");

// Função para trocar entre qualquer tela do site
function abrirTela(idTela) {
    // Esconde todas as telas
    document.querySelectorAll(".tela-ativa").forEach((tela) => {
        tela.classList.remove("tela-ativa");
        tela.classList.add("tela-inativa");
    });

    // Mostra apenas a tela desejada
    const telaDestino = document.getElementById(idTela);
    telaDestino.classList.remove("tela-inativa");
    telaDestino.classList.add("tela-ativa");
}

// Digitar números
botoesNumericos.forEach((botao) => {
    botao.addEventListener("click", () => {
        if (visor.value.length < 10) {
            visor.value += botao.innerText;
            if (visor.value.length === 2 || visor.value.length === 5) {
                visor.value += "/";
            }
        }
    });
});

// Apagar um por um
document.getElementById("btn-limpar").addEventListener("click", () => {
    if (visor.value.endsWith("/")) {
        visor.value = visor.value.slice(0, -2);
    } else {
        visor.value = visor.value.slice(0, -1);
    }
});

// Verificar senha e ir para o menu
document.getElementById("btn-OK").addEventListener("click", () => {
    if (visor.value === DATA_CORRETA || visor.value === data_CORRETA) {
        abrirTela("tela-menu");
    } else {
        alert("Data incorreta! Tente novamente ❤️");
        visor.value = "";
    }
});

// Lógica do Carrossel de Memórias (mostra uma foto por vez ao clicar)
let fotoAtual = 0;
const cardsFoto = document.querySelectorAll(".card-foto");

function atualizarCarrossel() {
    cardsFoto.forEach((card, index) => {
        card.style.display = index === fotoAtual ? "block" : "none";
    });
}

function proximaoFoto() {
    fotoAtual = (fotoAtual + 1) % cardsFoto.length; // Volta para a primeira ao chegar no fim
    atualizarCarrossel();
}

// Inicia mostrando apenas a primeira foto do carrossel
atualizarCarrossel();

// 4. JOGO DA MEMÓRIA (CARTAS)
const tabuleiro = document.querySelector(".tabuleiro");
const cartas = Array.from(document.querySelectorAll(".carta"));

// Coloque aqui o caminho das 4 fotos (correspondentes ao data-pair="1", "2", "3", "4")
const fotosPares = {
    "1": "imagens/1.jpeg",
    "2": "imagens/5.jpeg",
    "3": "imagens/3.jpeg",
    "4": "imagens/8.jpeg",
    "5": "imagens/11.jpeg",
    "6": "imagens/6.jpeg"
};


let primeiraCarta = null;
let segundaCarta = null;
let travarTabuleiro = false;
let paresEncontrados = 0;

function embaralharCartas() {
    cartas.sort(() => Math.random() - 0.5);
    cartas.forEach((carta) => {
        carta.classList.remove("virada", "combinada");
        carta.innerText = "❓";
        tabuleiro.appendChild(carta);
    });
}

cartas.forEach((carta) => {
    carta.addEventListener("click", () => {
        // Ignora clique se estiver travado, na mesma carta ou num par já encontrado
        if (travarTabuleiro || carta === primeiraCarta || carta.classList.contains("combinada")) {
            return;
        }

        // Vira a carta
        carta.classList.add("virada");
        const caminhoFoto = fotosPares[carta.dataset.pair];
        carta.innerHTML = `<img src="${caminhoFoto}" class="img-carta">`;
        
        if (!primeiraCarta) {
            primeiraCarta = carta;
            return;
        }

        segundaCarta = carta;
        verificarPar();
    });
});

function verificarPar() {
    const ehPar = primeiraCarta.dataset.pair === segundaCarta.dataset.pair;

    if (ehPar) {
        primeiraCarta.classList.add("combinada");
        segundaCarta.classList.add("combinada");
        paresEncontrados++;
        resetarJogada();

        if (paresEncontrados === 6) {
            setTimeout(() => {
                alert("Parabéns meu amor! Você encontrou todos os pares ❤️");
                paresEncontrados = 0;
                embaralharCartas(); // Reinicia o jogo embaralhado
            }, 400);
        }
    } else {
        travarTabuleiro = true;
        setTimeout(() => {
            primeiraCarta.classList.remove("virada");
            segundaCarta.classList.remove("virada");
            primeiraCarta.innerText = "❓";
            segundaCarta.innerText = "❓";
            resetarJogada();
        }, 800);
    }
}

function resetarJogada() {
    [primeiraCarta, segundaCarta, travarTabuleiro] = [null, null, false];
}
function abrirCarta() {
    document.getElementById("envelope-fechado").style.display = "none";
    document.getElementById("conteudo-carta").style.display = "flex";
}

// Embaralha as cartas assim que a página carrega
embaralharCartas();
const musica = document.getElementById("musicaFundo");

// Defina o início e o fim do trecho em SEGUNDOS
const INICIO_TRECHO = 74; // Ex: começa em 0:45
const FIM_TRECHO = 137;    // Ex: termina em 1:30

// Quando a música passar do tempo final, volta para o início do trecho
musica.addEventListener("timeupdate", () => {
    if (musica.currentTime >= FIM_TRECHO) {
        musica.currentTime = INICIO_TRECHO;
    }
});

// No clique do botão OK (quando acertar a senha)
document.getElementById("btn-OK").addEventListener("click", () => {
    if (visor.value === DATA_CORRETA) {
        musica.volume = 0.5;
        musica.currentTime = INICIO_TRECHO; // Pula direto para o trecho
        musica.play();
        abrirTela("tela-menu");
    } else {
        alert("Data incorreta! Tente novamente ❤️");
        visor.value = "";
    }
});