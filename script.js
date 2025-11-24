import { GameManager } from './classes/GameManager.js';

const gameManager = new GameManager();

// Initialisation des écouteurs
document.getElementById('options-button').addEventListener('click', () => {
    document.getElementById('size-selector-panel').classList.remove('hidden');
});

document.getElementById('confirm-size-button').addEventListener('click', () => {
    const size = parseInt(document.getElementById('size-selector').value);
    document.getElementById('size-selector-panel').classList.add('hidden');
    
    gameManager.updateGameData(size).then(() => {
        gameManager.ui.showReadyBoard(); 
    });
});

document.getElementById('start-button').addEventListener('click', () => {
    gameManager.start();
});

document.getElementById('stop-button').addEventListener('click', () => {
    gameManager.stopGame();
});

document.getElementById('pause-button').addEventListener('click', () => {
    gameManager.togglePause();
});

document.getElementById('resume-button').addEventListener('click', () => {
    gameManager.togglePause();
});

document.getElementById('victory-restart-button').addEventListener('click', () => {
    document.getElementById('victory-panel').classList.add('hidden');
    document.getElementById('options-button').click();
});