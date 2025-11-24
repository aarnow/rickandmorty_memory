import { Card } from './Card.js';

export class GameData {
    constructor(pairsCount) {
        this.pairsCount = pairsCount; 
        this.cards = [];
        this.selectedCards = [];
        this.moves = 0;
        this.matchedPairs = 0;
        this.timer = 0;
    }

    async generateCards(pairsCount) {
        const ids = this._generateRandomIds(pairsCount); 
        const json = await this._fetchCharacters(ids);
        this.cards = [...json, ...json].map(e => new Card(e.image));
    }

    _generateRandomIds(pairsCount) {
        const ids = new Set();
        while (ids.size < pairsCount) { 
            ids.add(Math.floor(Math.random() * 826) + 1);
        }
        return Array.from(ids);
    }

    async _fetchCharacters(ids) {
        try {
            const response = await fetch(`https://rickandmortyapi.com/api/character/${ids.join(',')}`);
            if (!response.ok) throw new Error('Erreur API');
            const data = await response.json();
            return Array.isArray(data) ? data : [data];
        } catch (error) {
            console.error('Erreur lors de la récupération des personnages:', error);
            return [];
        }
    }

    getCard(index) {
        return this.cards[index];
    }

    getTotalPairs() {
        return this.pairsCount;
    }

    compareSelectedCards() {
        return this.selectedCards[0].getValue() === this.selectedCards[1].getValue();
    }

    incrementMoves() {
        this.moves++;
    }

    resetSelectedCards() {
        this.selectedCards = [];
    }

    resetGame() {
        this.moves = 0;
        this.matchedPairs = 0;
        this.selectedCards = [];
        this.timer = 0;
        this.cards.forEach(card => card.unflipCard());
        this.shuffle();
    }

    shuffle() {
        this.cards.sort(() => Math.random() - 0.5);
    }
}