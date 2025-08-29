<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>A Aventura da Floresta Mágica</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>A Aventura da Floresta Mágica</h1>
        <div id="story-container">
            <p id="story-text"></p>
        </div>
        <div id="options-container">
            </div>
    </div>
    <script src="script.js"></script>
</body>
</html>

// A nossa história, organizada em "cenas".
// Cada cena tem um texto e as opções de escolha.
const story = {
    start: {
        text: "Você se encontra na beira de uma floresta misteriosa. Uma placa velha diz: 'Entre apenas se tiver coragem de enfrentar os três desafios.' O que você faz?",
        options: [
            { text: "Entrar na floresta.", nextScene: "forestEntrance" },
            { text: "Voltar para casa.", nextScene: "gameOver" }
        ]
    },
    forestEntrance: {
        text: "Você respira fundo e entra na floresta escura. A luz do sol mal atravessa as copas das árvores. Logo à frente, a trilha se divide em dois caminhos: um para a direita, que parece seguro, e outro para a esquerda, que tem uma névoa estranha. Qual caminho você escolhe?",
        options: [
            { text: "Seguir o caminho da direita.", nextScene: "pathRight" },
            { text: "Seguir o caminho da esquerda.", nextScene: "pathLeft" }
        ]
    },
    pathRight: {
        text: "O caminho da direita é tranquilo e iluminado. Você caminha por alguns minutos e encontra uma velha cabana. De longe, você consegue ouvir um barulho vindo de dentro.",
        options: [
            { text: "Entrar na cabana.", nextScene: "cabin" },
            { text: "Contornar a cabana e seguir em frente.", nextScene: "forestDeep" }
        ]
    },
    pathLeft: {
        text: "Você decide seguir o caminho com névoa. A cada passo, a névoa fica mais densa e você se sente perdido. De repente, você pisa em algo estranho e um portal se abre, te engolindo. Fim de jogo!",
        options: [
            { text: "Reiniciar o jogo.", nextScene: "start" }
        ]
    },
    cabin: {
        text: "Você entra na cabana e encontra um velho mago dormindo. Em uma mesa, há um mapa do tesouro. Você pode pegá-lo ou deixá-lo.",
        options: [
            { text: "Pegar o mapa.", nextScene: "gotMap" },
            { text: "Deixar o mago e o mapa em paz.", nextScene: "forestDeep" }
        ]
    },
    forestDeep: {
        text: "Você chega ao centro da floresta. As árvores se movem, revelando uma clareira com um pedestal. No topo, brilha um cristal mágico. Você conseguiu! Parabéns!",
        options: [
            { text: "Reiniciar o jogo.", nextScene: "start" }
        ]
    },
    gotMap: {
        text: "Você pega o mapa. O mago acorda, sorri para você e diz: 'Agora você tem o guia para o tesouro. Siga em frente e seja corajoso!'. Você sente uma energia especial e avança para o centro da floresta. Fim de jogo!",
        options: [
            { text: "Reiniciar o jogo.", nextScene: "start" }
        ]
    },
    gameOver: {
        text: "Você decide que a floresta é perigosa demais e volta para casa. A aventura termina antes mesmo de começar. Fim de jogo!",
        options: [
            { text: "Tentar novamente.", nextScene: "start" }
        ]
    }
};

let currentScene = "start";

// Pega os elementos do HTML
const storyTextElement = document.getElementById("story-text");
const optionsContainer = document.getElementById("options-container");

// Função para mostrar uma cena do jogo
function showScene(sceneName) {
    const scene = story[sceneName];
    if (!scene) {
        console.error("Cena não encontrada:", sceneName);
        return;
    }
    
    // Atualiza o texto da história
    storyTextElement.textContent = scene.text;

    // Limpa os botões de opções anteriores
    optionsContainer.innerHTML = '';

    // Cria novos botões para cada opção da cena
    scene.options.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option.text;
        button.classList.add("option-button");
        button.addEventListener("click", () => {
            currentScene = option.nextScene;
            showScene(currentScene);
        });
        optionsContainer.appendChild(button);
    });
}

// Inicia o jogo com a primeira cena
showScene(currentScene);