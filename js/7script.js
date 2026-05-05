const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const restartBtn = document.querySelector('.restart-btn');

// Áudios
const music = document.getElementById('background-music');
const deadSound = document.getElementById('dead-sound');

/* =========================
   PLACAR
========================= */
const scoreBoard = document.createElement('div');
scoreBoard.classList.add('score-board');

scoreBoard.style.position = 'absolute';
scoreBoard.style.top = '20px';
scoreBoard.style.left = '20px';
scoreBoard.style.padding = '15px 20px';
scoreBoard.style.background = 'rgba(0,0,0,0.65)';
scoreBoard.style.color = '#fff';
scoreBoard.style.fontSize = '24px';
scoreBoard.style.lineHeight = '1.6';
scoreBoard.style.fontFamily = 'Arial, sans-serif';
scoreBoard.style.borderRadius = '12px';
scoreBoard.style.zIndex = '999';
scoreBoard.style.minWidth = '250px';

document.querySelector('.game-board').appendChild(scoreBoard);

/* =========================
   PAINEL ÚLTIMA PONTUAÇÃO
========================= */
const ultimaPontuacao = document.createElement('div');

ultimaPontuacao.style.display = 'none';
ultimaPontuacao.style.textAlign = 'center';
ultimaPontuacao.style.background = 'rgba(0,0,0,0.85)';
ultimaPontuacao.style.padding = '20px';
ultimaPontuacao.style.borderRadius = '20px';
ultimaPontuacao.style.border = '2px solid #fff';
ultimaPontuacao.style.marginBottom = '20px';
ultimaPontuacao.style.color = '#fff';
ultimaPontuacao.style.fontFamily = 'Arial, sans-serif';

const ultimoScore = localStorage.getItem('ultimaPontuacao');

if (ultimoScore !== null) {
    ultimaPontuacao.innerHTML = `
        <h2 style="margin:0 0 10px; color:#ffeb3b;">Última Partida</h2>
        <p style="margin:0; font-size:22px;">${ultimoScore} pontos</p>
    `;

    restartBtn.parentNode.insertBefore(ultimaPontuacao, restartBtn);
    ultimaPontuacao.style.display = 'block';
}

/* =========================
   VARIÁVEIS
========================= */
restartBtn.style.display = 'none';

let score = 0;
let pulosCorretos = 0;
let gameOver = false;

let velocidade = 1;
let multiplicadorPontos = 1;
let duracaoAtual = 2;

let vidas = 1;
let invulneravel = false;

/* =========================
   ATUALIZA PAINEL
========================= */
function atualizarPlacar() {
    scoreBoard.innerHTML = `
        <div>Pontos: <span style="color:#ffeb3b">${score}</span></div>
        <div>Vidas: <span style="color:#ff5252">${vidas}</span></div>
        <div>Pulos: <span style="color:#4caf50">${pulosCorretos}</span></div>
        <div>Velocidade: <span style="color:#03a9f4">${velocidade.toFixed(1)}x</span></div>
    `;
}

atualizarPlacar();

/* =========================
   VELOCIDADE SEM BUG
========================= */
function atualizarVelocidade() {

    const posicaoAtual = pipe.offsetLeft;

    pipe.style.animation = 'none';
    pipe.style.left = `${posicaoAtual}px`;

    pipe.offsetHeight;

    duracaoAtual = 2 / velocidade;

    pipe.style.animation =
        `pipe-animation ${duracaoAtual}s infinite linear`;

    pipe.style.animationDelay =
        `-${((window.innerWidth - posicaoAtual) / window.innerWidth) * duracaoAtual}s`;
}

/* =========================
   AUMENTA VELOCIDADE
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
   SCORE AUTOMÁTICO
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

    if (music && music.paused) {
        music.play().catch(() => {});
    }

    if (mario.classList.contains('jump')) return;

    mario.classList.add('jump');

    setTimeout(() => {
        mario.classList.remove('jump');
    }, 500);
};

/* =========================
   CONTROLES
========================= */
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'ArrowUp') jump();
});

document.addEventListener('mousedown', (e) => {
    if (e.button === 0) jump();
});

document.addEventListener('touchstart', jump);

/* =========================
   LOOP PRINCIPAL
========================= */
let passouObstaculo = false;

const loop = setInterval(() => {

    const pipePosition = pipe.offsetLeft;

    const marioPosition = +window
        .getComputedStyle(mario)
        .bottom.replace('px', '');

    /* COLISÃO */
    if (
        pipePosition <= 120 &&
        pipePosition > 0 &&
        marioPosition < 80
    ) {

        if (!invulneravel) {

            if (vidas > 0) {

                vidas--;
                invulneravel = true;

                atualizarPlacar();

                const piscar = setInterval(() => {
                    mario.style.opacity =
                        mario.style.opacity === '0' ? '1' : '0';
                }, 100);

                setTimeout(() => {
                    clearInterval(piscar);
                    mario.style.opacity = '1';
                    invulneravel = false;
                }, 1200);

            } else {

                /* GAME OVER */
                gameOver = true;

                localStorage.setItem(
                    'ultimaPontuacao',
                    score
                );

                if (music) music.pause();
                if (deadSound) deadSound.play();

                pipe.style.animation = 'none';
                pipe.style.left = `${pipePosition}px`;

                mario.style.animation = 'none';
                mario.style.bottom = `${marioPosition}px`;

                mario.src = './images/game-over.png';
                mario.style.width = '180px';
                mario.style.marginLeft = '50px';

                ultimaPontuacao.innerHTML = `
                    <h1 style="color:#ff5252;margin:0 0 10px">
                        GAME OVER
                    </h1>

                    <p style="font-size:22px">
                        Pontos: ${score}
                    </p>

                    <p style="color:#4caf50">
                        Pulos: ${pulosCorretos}
                    </p>

                    <p style="color:#03a9f4">
                        Velocidade: ${velocidade.toFixed(1)}x
                    </p>
                `;

                ultimaPontuacao.style.display = 'block';

                restartBtn.parentNode.insertBefore(
                    ultimaPontuacao,
                    restartBtn
                );

                setTimeout(() => {
                    restartBtn.style.display = 'block';
                    restartBtn.style.margin = '0 auto';
                }, 2000);

                clearInterval(loop);
                clearInterval(tempoScore);
                clearInterval(aumentarVelocidade);
            }
        }
    }

    /* PASSOU O CANO */
    if (pipePosition < 0) {
        passouObstaculo = false;
    }

    /* PULO CERTO */
    if (
        pipePosition <= 120 &&
        pipePosition > 0 &&
        marioPosition >= 80 &&
        !passouObstaculo
    ) {

        pulosCorretos++;
        score += 5 * multiplicadorPontos;

        passouObstaculo = true;

        if (pulosCorretos % 50 === 0) {
            vidas++;
        }

        atualizarPlacar();
    }

}, 10);

/* =========================
   REINICIAR
========================= */
function reiniciarJogo() {
    location.reload();
}s