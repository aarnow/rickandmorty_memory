import { GameData } from './GameData.js';
import { BoardGameUI } from './BoardGameUI.js';

export class GameManager {
    constructor() {
        this.gameData = new GameData(4);
        this.ui = new BoardGameUI();
        this.ui.setGameManager(this);
        this.isGameRunning = false;
        this.isPaused = false;
        this.timerInterval = null;
        this.updateGameData(4); 
    }

    async updateGameData(size) {
        const pairsCount = (size * size) / 2;
        this.gameData = new GameData(pairsCount);

        await this.gameData.generateCards(pairsCount);
        this.gameData.shuffle();
        this.ui.updateBoardSize(size);
        this.ui.updateCards(this.gameData.cards);
        this.gameData.resetSelectedCards();
    }

    start() {
        if (this.isGameRunning) return;
        
        if (this.gameData.cards.length === 0) {
            alert("Veuillez choisir une difficulté dans les options avant de démarrer.");
            return;
        }

        this.isGameRunning = true;
        this.isPaused = false;

        document.getElementById('pause-panel').classList.add('hidden'); 
        this.ui.updateScore(0, 0);
        this.ui.updateTime(0);
        this.ui.showInGameButtons();
        this.ui.updateCards(this.gameData.cards);

        this.startTimer();
    }

    startTimer() {
        let seconds = this.gameData.timer;
        clearInterval(this.timerInterval);
        this.timerInterval = setInterval(() => {
            if (!this.isPaused) {
                seconds++;
                this.ui.updateTime(seconds);
                this.gameData.timer = seconds;
            }
        }, 1000);
    }

    togglePause() {
        this.isPaused = !this.isPaused;
        const pausePanel = document.getElementById('pause-panel');
        const pauseButton = document.getElementById('pause-button');

        if (this.isPaused) {
            pausePanel.classList.remove('hidden');
            pauseButton.textContent = 'Reprendre';
        } else {
            pausePanel.classList.add('hidden');
            pauseButton.textContent = 'Pause';
        }
    }

    stopGame() {
        this.isGameRunning = false;
        this.isPaused = false;
        clearInterval(this.timerInterval);
        document.getElementById('pause-panel').classList.add('hidden');
        this.ui.showStartButtons();
        this.ui.resetBoard();
        this.gameData.resetGame();
    }

    restart() {
        this.stopGame();
        this.start();
    }

    async selectCard(index) {
        if (!this.isGameRunning || this.isPaused) return;
        
        const card = this.gameData.getCard(index);
        if (card.isFlipped || this.gameData.selectedCards.length >= 2) {
            return;
        }

        card.flipCard();
        this.gameData.selectedCards.push(card);
        this.ui.updateCards(this.gameData.cards);

        if (this.gameData.selectedCards.length === 2) {
            this.gameData.incrementMoves();
            this.ui.updateScore(this.gameData.moves, this.gameData.matchedPairs);

            if (this.gameData.compareSelectedCards()) {
                this.gameData.matchedPairs++;
                this.ui.updateScore(this.gameData.moves, this.gameData.matchedPairs);
                
                if (this.gameData.matchedPairs === this.gameData.getTotalPairs()) {
                    this.isGameRunning = false;
                    clearInterval(this.timerInterval);
                    await this.wait(0.5);
                    this.ui.displayVictoryPanel(this.gameData.moves, this.gameData.timer);
                }
            } else {
                await this.wait(1);
                this.gameData.selectedCards.forEach(card => card.unflipCard());
                this.ui.updateCards(this.gameData.cards);
            }
            this.gameData.resetSelectedCards();
        }
    }

    wait(seconds) {
        return new Promise(resolve => setTimeout(resolve, seconds * 1000));
    }
}