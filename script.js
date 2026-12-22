const DATA_CORRETA = "06/12/26"; 
const data_CORRETA = "06/12/2026";
const visor = document.getElementById("visor");
const botoesNumericos = document.querySelectorAll(".btn-num");

const musica = document.getElementById("musicaFundo");
const btnMusica = document.getElementById("btn-musica");

// Defina o início e o fim do trecho em SEGUNDOS
const INICIO_TRECHO = 74; // Ex: começa em 1:14
const FIM_TRECHO = 137;   // Ex: termina em 2:17

// Quando a música passar do tempo final, volta para o início do trecho
musica.addEventListener("timeupdate", () => {
    if (musica.currentTime >= FIM_TRECHO) {
        musica.currentTime = INICIO_TRECHO;
    }
});

// Função para pausar ou retomar a música
function alternarMusica() {
    if (musica.paused) {
        musica.play();
        btnMusica.innerText = "🔊";
    } else {
        musica.pause();
        btnMusica.innerText = "🔇";
    }
}

// Função para trocar entre qualquer tela do site
function abrirTela(idTela, salvarHistorico = true) {
    // Esconde todas as telas
    document.querySelectorAll(".tela-ativa").forEach((tela) => {
        tela.classList.remove("tela-ativa");
        tela.classList.add("tela-inativa");
    });

    // Mostra apenas a tela desejada
    const telaDestino = document.getElementById(idTela);
    telaDestino.classList.remove("tela-inativa");
    telaDestino.classList.add("tela-ativa");

    // Salva a tela no histórico para o botão "Voltar" do celular funcionar
    if (salvarHistorico) {
        history.pushState({ tela: idTela }, "", "#" + idTela);
    }
}

// Escuta quando a pessoa aperta o botão "Voltar" do celular
window.addEventListener("popstate", (evento) => {
    if (evento.state && evento.state.tela) {
        abrirTela(evento.state.tela, false);
    } else {
        // Se já estiver no menu ou tentar voltar demais, mantém no menu em vez de sair do site
        abrirTela("tela-menu", false);
    }
});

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

// Verificar senha, tocar música e ir para o menu (UNIFICADO)
document.getElementById("btn-OK").addEventListener("click", () => {
    if (visor.value === DATA_CORRETA || visor.value === data_CORRETA) {
        musica.volume = 0.5;
        musica.currentTime = INICIO_TRECHO; // Pula direto para o trecho
        musica.play().catch((erro) => console.log("Erro ao tocar:", erro));
        btnMusica.style.display = "flex"; // Mostra o botão de música lá em cima
        btnMusica.innerText = "🔊";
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

// Coloque aqui o caminho das 6 fotos (correspondentes ao data-pair="1" até "6")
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