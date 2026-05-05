const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const restartBtn = document.querySelector('.restart-btn');

// Elementos de áudio
const music = document.getElementById('background-music');
const deadSound = document.getElementById('dead-sound');

/* =========================
   PLACAR E VARIÁVEIS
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

restartBtn.style.display = 'none';
let score = 0;
let pulosCorretos = 0;
let gameOver = false;
let velocidade = 1;
let multiplicadorPontos = 1;

function atualizarPlacar() {
    scoreBoard.innerHTML = `
        Pontos: ${score}<br>
        Pulos: ${pulosCorretos}<br>
        Velocidade: ${velocidade.toFixed(1)}
    `;
}
atualizarPlacar();

/* =========================
   LÓGICA DE VELOCIDADE E TEMPO
========================= */
const aumentarVelocidade = setInterval(() => {
    if (!gameOver) {
        velocidade *= 1.10;
        multiplicadorPontos *= 2;
        let novaDuracao = 2 / velocidade;
        pipe.style.animation = `pipe-animation ${novaDuracao}s infinite linear`;
        atualizarPlacar();
    }
}, 10000);

const tempoScore = setInterval(() => {
    if (!gameOver) {
        score += 1 * multiplicadorPontos;
        atualizarPlacar();
    }
}, 1000);

/* =========================
   PULO E CONTROLES
========================= */
const jump = () => {
    if (gameOver) return;

    // Tenta tocar a música e ignora erros caso o navegador ainda bloqueie
    if (music && music.paused) {
        music.play().catch(() => {}); 
    }

    if (mario.classList.contains('jump')) return;

    mario.classList.add('jump');

    setTimeout(() => {
        mario.classList.remove('jump');
    }, 500);
};

document.addEventListener('keydown', jump);
document.addEventListener('mousedown', (event) => { if (event.button === 0) jump(); });
document.addEventListener('touchstart', jump);

/* =========================
   LOOP PRINCIPAL (COLISÃO)
========================= */
let passouObstaculo = false;

const loop = setInterval(() => {
    const pipePosition = pipe.offsetLeft;
    const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

    /* --- GAME OVER --- */
    if (pipePosition <= 125 && pipePosition > 0 && marioPosition < 80) {
        gameOver = true;

        // Gerenciamento de áudio
        if (music) music.pause();
        if (deadSound) deadSound.play();

        // Para as animações imediatamente[cite: 2, 3]
        pipe.style.animation = 'none';
        pipe.style.left = `${pipePosition}px`;

        mario.style.animation = 'none';
        mario.style.bottom = `${marioPosition}px`;

        mario.src = './images/game-over.png';
        mario.style.width = '180px';
        mario.style.marginLeft = '50px';

        // DELAY DE 3 SEGUNDOS PARA APARECER O BOTÃO[cite: 2]
        setTimeout(() => {
            restartBtn.style.display = 'block';
        }, 3000); // 3000 milissegundos = 3 segundos

        clearInterval(loop);
        clearInterval(tempoScore);
        clearInterval(aumentarVelocidade);
    }

    /* Pulo correto e Placar */
    if (pipePosition < 0) passouObstaculo = false;

    if (pipePosition <= 120 && pipePosition > 0 && marioPosition >= 80 && !passouObstaculo) {
        pulosCorretos++;
        score += 5 * multiplicadorPontos;
        passouObstaculo = true;
        atualizarPlacar();
    }
}, 10);

function reiniciarJogo() {
    location.reload();
}