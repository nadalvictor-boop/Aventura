const storyText = document.getElementById('story-text');
const optionsContainer = document.getElementById('options-container');
const restartButton = document.getElementById('restart-button');

// A história e as opções do jogo
const story = {
    start: {
        text: 'Era uma vez, o cachorro Fido, o elefante Dumbo e o camelo Camelot, que decidiram partir em uma grande aventura para encontrar a lendária Polenta Frita. Eles chegam a uma encruzilhada. Para onde devem ir?',
        options: [
            { text: 'Ir pela estrada da floresta', next: 'forest_path' },
            { text: 'Ir pelo caminho da montanha', next: 'mountain_path' }
        ]
    },
    forest_path: {
        text: 'O caminho da floresta é escuro e cheio de sons estranhos. De repente, uma coruja sábia aparece e pergunta: "Para encontrar a Polenta Frita, qual de vocês deve liderar o caminho?"',
        options: [
            { text: 'O elefante, pois ele é grande e forte', next: 'elephant_leads' },
            { text: 'O camelo, pois ele sabe o caminho no deserto', next: 'camel_leads_fail' },
            { text: 'O cachorro, pois ele tem o melhor faro', next: 'dog_leads_success' }
        ]
    },
    camel_leads_fail: {
        text: 'O camelo, acostumado ao deserto, se perde completamente na floresta. A missão fracassa! Que pena!',
        options: [
            { text: 'Recomeçar', next: 'start' }
        ]
    },
    mountain_path: {
        text: 'O caminho da montanha é íngreme e ventoso. Eles encontram uma ponte suspensa. O que eles devem fazer para atravessar?',
        options: [
            { text: 'Atravessar um de cada vez', next: 'cross_one_by_one' },
            { text: 'Atravessar todos juntos', next: 'cross_together_fail' }
        ]
    },
    cross_together_fail: {
        text: 'A ponte não suporta o peso de todos juntos e quebra! A Polenta Frita terá que esperar. Fim de jogo.',
        options: [
            { text: 'Recomeçar', next: 'start' }
        ]
    },
    cross_one_by_one: {
        text: 'Eles atravessam com segurança um de cada vez. No final da ponte, encontram uma placa que diz: "A Polenta Frita está perto. Qual é o animal que mais gosta de água?"',
        options: [
            { text: 'O camelo', next: 'wrong_answer_fail' },
            { text: 'O cachorro', next: 'wrong_answer_fail' },
            { text: 'O elefante', next: 'elephant_leads' }
        ]
    },
    wrong_answer_fail: {
        text: 'A placa acende e uma neblina os envolve, confundindo-os. A aventura terminou antes da hora. Fim de jogo.',
        options: [
            { text: 'Recomeçar', next: 'start' }
        ]
    },
    elephant_leads: {
        text: 'O elefante Dumbo, sabendo que a Polenta Frita é um prato pesado, usa sua tromba para sentir a fragrância no ar e os guia até um campo de milho. Eles chegam a um riacho. Como eles vão atravessar?',
        options: [
            { text: 'O elefante faz uma ponte com seu corpo', next: 'elephant_bridge_success' },
            { text: 'O cachorro tenta nadar', next: 'dog_swim_fail' }
        ]
    },
    dog_leads_success: {
        text: 'O faro do cachorro os leva direto para uma pequena cabana no meio da floresta. Lá, um cozinheiro os cumprimenta: "Vocês são os heróis que encontraram o caminho! A Polenta Frita está pronta!"',
        options: [
            { text: 'Recomeçar', next: 'start' }
        ]
    },
    dog_swim_fail: {
        text: 'O cachorro é levado pela correnteza e eles não conseguem seguir em frente. A aventura terminou. Fim de jogo.',
        options: [
            { text: 'Recomeçar', next: 'start' }
        ]
    },
    elephant_bridge_success: {
        text: 'O elefante se deita e faz uma ponte com seu corpo. O cachorro e o camelo atravessam sobre ele. Do outro lado, eles encontram a lendária Polenta Frita dourada e crocante. Missão cumprida! Eles se deliciam!',
        options: [
            { text: 'Recomeçar', next: 'start' }
        ]
    }
};

function startGame() {
    showStory('start');
}

function showStory(storyKey) {
    const currentStory = story[storyKey];
    storyText.innerText = currentStory.text;
    optionsContainer.innerHTML = '';
    restartButton.style.display = 'none';

    currentStory.options.forEach(option => {
        const button = document.createElement('button');
        button.innerText = option.text;
        button.addEventListener('click', () => {
            if (option.next) {
                showStory(option.next);
            }
        });
        optionsContainer.appendChild(button);
    });

    if (currentStory.options.length === 1 && currentStory.options[0].next === 'start') {
        restartButton.style.display = 'block';
    }
}

restartButton.addEventListener('click', startGame);

// Iniciar o jogo quando a página carregar
startGame();