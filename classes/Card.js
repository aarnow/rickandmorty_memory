export class Card {
    constructor(imageSrc) {
        this.imageSrc = imageSrc;
        this.isFlipped = false;
    }

    getValue() {
        return this.imageSrc;
    }

    flipCard() {
        this.isFlipped = true;
    }

    unflipCard() {
        this.isFlipped = false;
    }
}