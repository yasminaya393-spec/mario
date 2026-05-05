// Seleciona os elementos do HTML para serem usados no JavaScript
const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');

// Seleciona o elemento de áudio que você criou no HTML[cite: 2]
const music = document.getElementById('background-music');

// Função que faz o Mário pular adicionando a classe CSS de animação[cite: 2]
const jump = () => {
    // Inicia a música no primeiro comando do jogador[cite: 2]
    // Isso resolve o bloqueio de "autoplay" dos navegadores
    music.play();

    mario.classList.add('jump');

    // Remove a classe após 500ms para que ele possa pular de novo depois[cite: 2]
    setTimeout(() => {
        mario.classList.remove('jump');
    }, 500);
}

// Loop que roda a cada 10ms para verificar se o jogador perdeu[cite: 2]
const loop = setInterval(() => {
    // Pega a posição atual do cano na tela[cite: 2]
    const pipePosition = pipe.offsetLeft;
    // Pega a altura atual do Mário (convertendo de string 'px' para número)[cite: 2]
    const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

    // Lógica de colisão: verifica se o cano encostou no Mário[cite: 2]
    if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 80) {
        
        // Para a animação do cano e trava ele onde bateu[cite: 2]
        pipe.style.animation = 'none';
        pipe.style.left = `${pipePosition}px`;

        // Para a animação do Mário e trava ele na altura atual[cite: 2]
        mario.style.animation = 'none';
        mario.style.bottom = `${marioPosition}px`;

        // Troca o GIF do Mário pela imagem de Game Over[cite: 2]
        mario.src = './images/game-over.png';
        mario.style.width = '180px';
        mario.style.marginLeft = '50px';

        // PARA A MÚSICA quando o jogador colidir[cite: 2]
        music.pause();
        music.currentTime = 0; // Reseta a música para o início

        // Para o loop de verificação[cite: 2]
        clearInterval(loop);
    }
}, 10);

// Adiciona "ouvintes" para capturar o comando de pulo[cite: 2]
document.addEventListener('keydown', jump);
// document.addEventListener('touchstart', jump); 
// document.addEventListener('mousedown', jump);