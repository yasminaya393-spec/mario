const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const restartBtn = document.querySelector('.restart-btn');

/* =========================
   CRIAR PLACAR NA TELA
========================= */
const scoreBoard = document.createElement('div');
scoreBoard.classList.add('score-board');
scoreBoard.style.position = 'absolute';
scoreBoard.style.top = '20px';
scoreBoard.style.left = '20px';
scoreBoard.style.padding = '10px 20px';
scoreBoard.style.background = 'rgba(0,0,0,0.5)';
scoreBoard.style.color = '#fff';
scoreBoard.style.fontSize = '24px';
scoreBoard.style.fontWeight = 'bold';
scoreBoard.style.borderRadius = '10px';
scoreBoard.style.zIndex = '999';

document.querySelector('.game-board').appendChild(scoreBoard);

/* =========================
   VARIÁVEIS
========================= */
restartBtn.style.display = 'none';

let score = 0;
let pulosCorretos = 0;
let gameOver = false;

/* velocidade inicial */
let velocidade = 2;

/* pontos extras aumentam conforme velocidade */
let multiplicadorPontos = 1;

/* duração atual */
let duracaoAtual = 2;

/* Atualiza placar */
function atualizarPlacar() {
    scoreBoard.innerHTML = `
        Pontos: ${score}<br>
        Pulos: ${pulosCorretos}<br>
        Velocidade: ${velocidade.toFixed(1)}x
    `;
}

atualizarPlacar();

/* =========================
   FUNÇÃO PARA TROCAR VELOCIDADE
========================= */
function atualizarVelocidade() {

    /* pega posição atual do cano */
    const posicaoAtual = pipe.offsetLeft;

    /* pausa animação atual */
    pipe.style.animation = 'none';
    pipe.style.left = `${posicaoAtual}px`;

    /* força renderização */
    pipe.offsetHeight;

    /* nova duração */
    duracaoAtual = 2 / velocidade;

    /* reinicia animação SEM voltar pro meio */
    pipe.style.animation = `pipe-animation ${duracaoAtual}s infinite linear`;
    pipe.style.animationDelay = `-${((window.innerWidth - posicaoAtual) / window.innerWidth) * duracaoAtual}s`;
}

/* =========================
   AUMENTA VELOCIDADE A CADA 10s
========================= */
const aumentarVelocidade = setInterval(() => {

    if (!gameOver) {

        velocidade *= 1.10;
        multiplicadorPontos *= 2;

        atualizarVelocidade();
        atualizarPlacar();
    }

}, 10000);

/* =========================
   CONTADOR DE TEMPO
========================= */
const tempoScore = setInterval(() => {
    if (!gameOver) {
        score += 1 * multiplicadorPontos;
        atualizarPlacar();
    }
}, 1000);

/* =========================
   PULO
========================= */
const jump = () => {

    if (gameOver) return;
    if (mario.classList.contains('jump')) return;

    mario.classList.add('jump');

    setTimeout(() => {
        mario.classList.remove('jump');
    }, 500);
};

/* =========================
   CONTROLES
========================= */
document.addEventListener('keydown', jump);

document.addEventListener('mousedown', (event) => {
    if (event.button === 0) jump();
});

document.addEventListener('touchstart', () => {
    jump();
});

/* =========================
   CONTAR PULO CORRETO
========================= */
let passouObstaculo = false;

/* =========================
   LOOP PRINCIPAL
========================= */
const loop = setInterval(() => {

    const pipePosition = pipe.offsetLeft;

    const marioPosition = +window
        .getComputedStyle(mario)
        .bottom.replace('px', '');

    /* GAME OVER */
    if (pipePosition <= 125 && pipePosition > 0 && marioPosition < 80) {

        gameOver = true;

        pipe.style.animation = 'none';
        pipe.style.left = `${pipePosition}px`;

        mario.style.animation = 'none';
        mario.style.bottom = `${marioPosition}px`;

        mario.src = './images/game-over.png';
        mario.style.width = '180px';
        mario.style.marginLeft = '50px';

        restartBtn.style.display = 'block';

        clearInterval(loop);
        clearInterval(tempoScore);
        clearInterval(aumentarVelocidade);
    }

    /* Detecta quando passou o cano */
    if (pipePosition < 0) {
        passouObstaculo = false;
    }

    /* Pulo correto */
    if (
        pipePosition <= 120 &&
        pipePosition > 0 &&
        marioPosition >= 80 &&
        !passouObstaculo
    ) {
        pulosCorretos++;
        score += 5 * multiplicadorPontos;
        passouObstaculo = true;
        atualizarPlacar();
    }

}, 10);

/* =========================
   REINICIAR
========================= */
function reiniciarJogo() {
    location.reload();
}  