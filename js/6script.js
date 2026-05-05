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
scoreBoard.style.padding = '15px';
scoreBoard.style.background = 'rgba(0,0,0,0.6)';
scoreBoard.style.color = '#fff';
scoreBoard.style.fontSize = '20px';
scoreBoard.style.fontFamily = 'Arial, sans-serif';
scoreBoard.style.borderRadius = '10px';
scoreBoard.style.zIndex = '999';
document.querySelector('.game-board').appendChild(scoreBoard);

restartBtn.style.display = 'none';

let score = 0;
let pulosCorretos = 0;
let gameOver = false;
let velocidade = 1;
let multiplicadorPontos = 1;
let vidas = 1; 
let proximaVidaPulos = 10; 
let invulneravel = false;

function atualizarPlacar() {
    scoreBoard.innerHTML = `
        <div style="color: #ffeb3b">Pontos: ${score}</div>
        <div style="color: #ff5252">Vidas: ${vidas}</div>
        <div style="color: #4caf50">Pulos: ${pulosCorretos}</div>
        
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

    if (music && music.paused) {
        music.play().catch(() => {}); 
    }

    if (mario.classList.contains('jump')) return;

    mario.classList.add('jump');

    setTimeout(() => {
        mario.classList.remove('jump');
    }, 500);
};

document.addEventListener('keydown', (e) => { if(e.code === 'Space' || e.code === 'ArrowUp') jump() });
document.addEventListener('mousedown', (event) => { if (event.button === 0) jump(); });
document.addEventListener('touchstart', jump);

/* =========================
   LOOP PRINCIPAL (COLISÃO E REGRAS)
========================= */
let passouObstaculo = false;

const loop = setInterval(() => {
    const pipePosition = pipe.offsetLeft;
    const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

    /* --- LÓGICA DE COLISÃO --- */
    if (pipePosition <= 150 && pipePosition > 0 && marioPosition < 80) {
        
        if (!invulneravel) {
            if (vidas > 0) {
                // Perde uma vida e continua
                vidas--;
                invulneravel = true;
                atualizarPlacar();

                // Efeito visual de dano (Mario pisca)
                mario.style.transition = '0.1s';
                let piscar = setInterval(() => {
                    mario.style.opacity = (mario.style.opacity === '0') ? '1' : '0';
                }, 100);

                // Remove invulnerabilidade após o perigo passar (1.2 segundos)
                setTimeout(() => {
                    clearInterval(piscar);
                    invulneravel = false;
                    mario.style.opacity = '1';
                }, 1200);

            } else {
                // GAME OVER REAL (0 Vidas)
                gameOver = true;

                if (music) music.pause();
                if (deadSound) deadSound.play();

                pipe.style.animation = 'none';
                pipe.style.left = `${pipePosition}px`;

                mario.style.animation = 'none';
                mario.style.bottom = `${marioPosition}px`;

                mario.src = './images/game-over.png';
                mario.style.width = '180px';
                mario.style.marginLeft = '50px';

                setTimeout(() => {
                    restartBtn.style.display = 'block';
                }, 2000);

                clearInterval(loop);
                clearInterval(tempoScore);
                clearInterval(aumentarVelocidade);
            }
        }
    }

    /* --- PULO CERTEIRO E GANHO DE VIDA --- */
    if (pipePosition < 0) passouObstaculo = false;

    if (pipePosition <= 120 && pipePosition > 0 && marioPosition >= 80 && !passouObstaculo) {
        pulosCorretos++;
        score += 5 * multiplicadorPontos;
        passouObstaculo = true;

        // Adiciona vida a cada 50 pulos
        if (pulosCorretos % 10 === 0) {
            vidas++;
            proximaVidaPulos += 10;
            
            // Efeito visual de "Level Up" no placar
            scoreBoard.style.backgroundColor = 'rgba(76, 175, 80, 0.8)';
            setTimeout(() => { scoreBoard.style.backgroundColor = 'rgba(0,0,0,0.6)'; }, 500);
        }
        
        atualizarPlacar();
    }
}, 10);

function reiniciarJogo() {
    location.reload();
}