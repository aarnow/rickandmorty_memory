export class BoardGameUI {
    constructor() {
        this.boardElement = document.getElementById('board');
        this.scoreElement = document.getElementById('score');
        this.movesElement = document.getElementById('moves');
        this.timeElement = document.getElementById('time');
        this.victoryPanel = document.getElementById('victory-panel');
        this.gameManager = null;
    }

    setGameManager(gameManager) {
        this.gameManager = gameManager;
    }

    updateBoardSize(size) {
        const board = document.getElementById('board');
        board.className = 'grid gap-2';
        if (size === 4) board.classList.add('grid-cols-4');
        else if (size === 6) board.classList.add('grid-cols-6');
        else if (size === 8) board.classList.add('grid-cols-8');
    }

    showReadyBoard() {
        document.getElementById('footer-in-game').classList.add('hidden');
        document.getElementById('footer-not-started').classList.remove('hidden');
    }

    updateCards(cards) {
        const board = document.getElementById('board');
        board.innerHTML = '';
        cards.forEach((card, index) => {
            const cardElement = document.createElement('div');
            cardElement.className = `w-16 h-20 md:w-20 md:h-24 lg:w-24 lg:h-32 cursor-pointer rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors overflow-hidden shadow-lg`;
            cardElement.dataset.index = index;
            
            if (card.isFlipped) {
                cardElement.classList.add('bg-white', 'p-1');
                cardElement.innerHTML = `
                    <img src="${card.getValue()}" class="w-full h-full object-cover rounded-lg">
                `;
            } else {
                cardElement.innerHTML = `
                    <div class="w-full h-full flex justify-center items-center text-2xl">?</div>
                `;
            }
            
            cardElement.addEventListener('click', () => this.gameManager.selectCard(index));
            board.appendChild(cardElement);
        });
    }

    updateScore(moves, pairs) {
        this.movesElement.textContent = moves;
        this.scoreElement.textContent = pairs;
    }

    updateTime(time) {
        this.timeElement.textContent = time + 's';
    }

    displayVictoryPanel(moves, time) {
        const content = this.victoryPanel.querySelector('h1') || document.createElement('h1');
        if (!content.parentElement) {
            this.victoryPanel.appendChild(content);
        }
        content.innerHTML = `VICTOIRE !<br><span class="text-lg text-green-400">Coups: ${moves} | Temps: ${time}s</span>`;
        this.victoryPanel.classList.remove('hidden');
    }

    showInGameButtons() {
        document.getElementById('footer-not-started').classList.add('hidden');
        document.getElementById('footer-in-game').classList.remove('hidden');
        document.getElementById('pause-button').textContent = 'Pause';
    }

    showStartButtons() {
        document.getElementById('footer-in-game').classList.add('hidden');
        document.getElementById('footer-not-started').classList.remove('hidden');
    }

    resetBoard() {
        this.boardElement.innerHTML = '';
        this.updateScore(0, 0);
        this.updateTime(0);
    }
}