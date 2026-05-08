const listaFrases = [
    "Querida mamãe,\n\nVocê é o abraço mais quente que já conheci, o colo onde todos os meus medos desaparecem. Cada momento ao seu lado é um presente que guardo no coração. Sua presença na minha vida é o maior tesouro que alguém poderia ter.\n\nObrigada por ser exatamente como você é!",
    
    "Mamãe querida,\n\nSeu sorriso ilumina meus dias mais escuros e sua força me inspira a nunca desistir. Você é minha heroína, meu exemplo de vida, aquela que sempre acreditou em mim mesmo quando eu duvidei.\n\nVocê é incrível!",
    
    "Minha amada mãe,\n\nEm cada passo da minha jornada, sinto sua mão me guiando com amor infinito. Sua sabedoria é a luz que ilumina meu caminho, e seu amor é o combustível que me faz seguir em frente.\n\nEternamente grata!",
    
    "Mãe do meu coração,\n\nVocê transforma momentos simples em memórias eternas com seu jeito único de amar. Cada dia ao seu lado é uma bênção, cada segundo compartilhado é um presente divino.\n\nCom amor incondicional!",
    
    "Querida mãe,\n\nSua voz tem o poder de acalmar qualquer tempestade dentro de mim. Quando ouço você, sei que tudo ficará bem, pois tenho o maior anjo da guarda que alguém poderia desejar.\n\nSempre sua!",
    
    "Mamãe amada,\n\nObrigada por enxugar minhas lágrimas quando nem eu mesma entendia por que chorava. Seu colo é meu porto seguro, seu abraço é meu refúgio nos momentos mais difíceis.\n\nCom gratidão eterna!",
    
    "Minha querida mãe,\n\nVocê é a prova viva de que anjos existem e andam entre nós todos os dias. Sua bondade e amor me fazem acreditar em um mundo melhor, mais justo e cheio de compaixão.\n\nTe amo demais!",
    
    "Mãe especial,\n\nSeu amor me ensinou que a força mais poderosa do universo mora em um coração de mãe. Obrigada por me ensinar a amar incondicionalmente e a ser uma pessoa melhor.\n\nDo fundo do coração!",
    
    "Querida mamãe,\n\nCada ruga sua conta uma história de amor, cada fio branco é uma noite dedicada a mim. Sua dedicação é a maior prova de amor que já recebi em toda minha vida.\n\nSempre grata!",
    
    "Amada mãe,\n\nNo jardim da minha vida, você é a flor mais bela e resistente. Mesmo nos invernos mais rigorosos, você floresce com amor, me mostrando que a beleza está na força.\n\nCom admiração infinita!",
    
    "Mamãe doce,\n\nMesmo quando o mundo parece desabar, sei que seu colo é meu porto seguro. Você é minha fortaleza, meu abrigo no temporal, minha certeza de que tudo vai ficar bem.\n\nEternamente sua!",
    
    "Minha mãe amada,\n\nSuas mãos que tanto trabalharam me ensinaram que o amor se prova nas pequenas ações. Cada gesto seu é uma declaração de amor, cada sacrifício uma prova do seu cuidado.\n\nCom reconhecimento eterno!",
    
    "Querida mãe,\n\nVocê é a melodia mais doce que embala meus sonhos desde o primeiro dia da minha vida. Sua presença é música para minha alma, sua voz é a canção que acalma meu coração.\n\nCom amor e ternura!",
    
    "Mãe preciosa,\n\nObrigado(a) por acreditar em mim quando nem eu mesma conseguia ver meu próprio valor. Você é a razão de eu acreditar em mim, de eu lutar pelos meus sonhos.\n\nEternamente grata!",
    
    "Minha querida,\n\nSeu amor é como o ar que respiro, invisível, mas essencial para minha existência. Sem você, eu não seria quem sou. Você é parte de mim em cada batida do coração.\n\nCom amor vitalício!",
    
    "Mamãe,\n\nVocê é meu exemplo de força, minha inspiração de bondade e meu refúgio de paz. Em você encontro tudo que preciso para ser feliz: amor, compreensão e carinho.\n\nSempre com você!",
    
    "Querida mãe, no Dia das Mães e sempre,\n\nEste mural de memórias é só um pequeno reflexo do imenso amor que sinto por você. Cada foto guarda momentos preciosos que vivemos juntos, cada cartinha é uma tentativa de expressar o que palavras jamais conseguirão descrever completamente.\n\nVocê é a melhor mãe do mundo e eu sou a pessoa mais sortuda por ter você na minha vida!\n\nFeliz Dia das Mães! 💙"
];

const listaImagens = [
    "fotos/f1.jpg",
    "fotos/f2.jpeg",
    "fotos/f3.jpeg",
    "fotos/f4.jpeg",
    "fotos/f5.jpeg",
    "fotos/f6.jpeg",
    "fotos/f7.jpeg",
    "fotos/f8.jpeg",
    "fotos/f9.jpeg",
    "fotos/f10.jpeg",
    "fotos/f11.jpeg",
    "fotos/f12.jpeg",
    "fotos/f13.jpeg",
    "fotos/f14.jpeg",
    "fotos/f15.jpeg",
    "fotos/f16.jpeg",
    "fotos/f17.jpg"
];

const imagem = document.getElementById('imagem');
const contadorAtual = document.getElementById('contadorAtual');
const contadorTotal = document.getElementById('contadorTotal');
const diasJuntas = document.getElementById('diasJuntas');
const cartinhaOverlay = document.getElementById('cartinhaOverlay');
const cartinhaConteudo = document.getElementById('cartinhaConteudo');
const cartinhaAtual = document.getElementById('cartinhaAtual');
const cartinhaTotal = document.getElementById('cartinhaTotal');

let indiceAtual = 0;
const totalFotos = listaImagens.length;

// Contador de dias desde 01/03/2009
function calcularDiasJuntas() {
    const dataNascimento = new Date(2009, 2, 1); // Mês 2 = Março (0-indexed)
    const dataHoje = new Date();
    const diferencaTempo = dataHoje.getTime() - dataNascimento.getTime();
    const dias = Math.floor(diferencaTempo / (1000 * 60 * 60 * 24));
    return dias;
}

function atualizarContadorDias() {
    const dias = calcularDiasJuntas();
    diasJuntas.textContent = dias.toLocaleString('pt-BR');
}

// Sistema de estrelinhas seguindo o mouse
let mouseX = 0;
let mouseY = 0;
let estrelinhasInterval;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

document.addEventListener('mouseenter', () => {
    estrelinhasInterval = setInterval(() => {
        if (mouseX && mouseY) {
            criarEstrelinha(mouseX + (Math.random() - 0.5) * 20, mouseY + (Math.random() - 0.5) * 20);
        }
    }, 80);
});

document.addEventListener('mouseleave', () => {
    clearInterval(estrelinhasInterval);
});

function criarEstrelinha(x, y) {
    const estrelinha = document.createElement('div');
    estrelinha.className = 'estrelinha';
    
    const estrelinhas = ['✨', '⭐', '💫', '🌟', '✨'];
    estrelinha.textContent = estrelinhas[Math.floor(Math.random() * estrelinhas.length)];
    
    estrelinha.style.left = x + 'px';
    estrelinha.style.top = y + 'px';
    
    const angulo = Math.random() * Math.PI * 2;
    const distancia = 30 + Math.random() * 60;
    const estrelaX = Math.cos(angulo) * distancia;
    const estrelaY = Math.sin(angulo) * distancia - 30;
    
    estrelinha.style.setProperty('--x', estrelaX + 'px');
    estrelinha.style.setProperty('--y', estrelaY + 'px');
    
    const tamanho = 15 + Math.random() * 25;
    estrelinha.style.fontSize = tamanho + 'px';
    
    document.getElementById('estrelinhas').appendChild(estrelinha);
    
    setTimeout(() => {
        if (estrelinha.parentNode) {
            estrelinha.parentNode.removeChild(estrelinha);
        }
    }, 1500);
}

// Funções da cartinha
function abrirCartinha() {
    cartinhaOverlay.classList.add('aberta');
    atualizarConteudoCartinha();
    
    // Efeito de estrelinhas ao abrir
    for (let i = 0; i < 12; i++) {
        setTimeout(() => {
            if (mouseX && mouseY) {
                criarEstrelinha(mouseX + (Math.random() - 0.5) * 100, mouseY + (Math.random() - 0.5) * 100);
            }
        }, i * 100);
    }
}

function fecharCartinha() {
    cartinhaOverlay.classList.remove('aberta');
}

function atualizarConteudoCartinha() {
    cartinhaConteudo.innerHTML = listaFrases[indiceAtual].replace(/\n/g, '<br>');
    cartinhaAtual.textContent = indiceAtual + 1;
}

function cartinhaAnterior() {
    if (indiceAtual > 0) {
        indiceAtual--;
        atualizarConteudoCartinha();
        atualizarFoto();
    }
}

function cartinhaProxima() {
    if (indiceAtual < totalFotos - 1) {
        indiceAtual++;
        atualizarConteudoCartinha();
        atualizarFoto();
    }
}

// Fechar cartinha com ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cartinhaOverlay.classList.contains('aberta')) {
        fecharCartinha();
    }
    if (e.key === 'ArrowRight' && cartinhaOverlay.classList.contains('aberta')) {
        e.preventDefault();
        cartinhaProxima();
    }
    if (e.key === 'ArrowLeft' && cartinhaOverlay.classList.contains('aberta')) {
        e.preventDefault();
        cartinhaAnterior();
    }
});

// Fechar cartinha clicando fora
cartinhaOverlay.addEventListener('click', (e) => {
    if (e.target === cartinhaOverlay) {
        fecharCartinha();
    }
});

// Inicialização
function inicializar() {
    contadorTotal.textContent = totalFotos;
    cartinhaTotal.textContent = totalFotos;
    atualizarContadorDias();
    setInterval(atualizarContadorDias, 60000);
    atualizarFoto();
}

function atualizarFoto() {
    imagem.style.opacity = '0';
    imagem.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        imagem.src = listaImagens[indiceAtual];
        imagem.alt = `Foto ${indiceAtual + 1} com mamãe`;
        
        imagem.onload = () => {
            imagem.style.opacity = '1';
            imagem.style.transform = 'scale(1)';
        };
        imagem.style.transition = 'all 0.3s ease';
        imagem.style.opacity = '1';
        imagem.style.transform = 'scale(1)';
    }, 200);
    
    contadorAtual.textContent = indiceAtual + 1;
}

function atualizarFotoEFrase() {
    atualizarFoto();
    
    // Efeito de estrelinhas ao trocar foto
    if (mouseX && mouseY) {
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                criarEstrelinha(mouseX, mouseY);
            }, i * 50);
        }
    }
}

function proximaFoto() {
    indiceAtual = (indiceAtual + 1) % totalFotos;
    
    const moldura = document.querySelector('.moldura');
    moldura.style.transform = 'scale(0.96)';
    setTimeout(() => {
        moldura.style.transform = 'scale(1)';
    }, 200);
    
    atualizarFotoEFrase();
}

// Inicializa quando a página carregar
document.addEventListener('DOMContentLoaded', inicializar);