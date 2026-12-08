import { LightningElement } from 'lwc';
import { CARD_COLORS } from 'c/utils';

export default class MemoryGameBoard extends LightningElement {
    cards = [];
    selectedCards = [];
    isChecking = false;
    gameWon = false;
    moves = 0;
    time = 0;
    timerId;
    showWinModal = false;


    connectedCallback() {
        this.initCards();
        console.log(this.cards);
    }

    initCards() {
        const pairs = [...CARD_COLORS, ...CARD_COLORS].sort(() => Math.random() - 0.5);
        this.cards = pairs.map((color, idx) => ({
            id: idx,
            color,
            isFlipped: false,
            isMatched: false
        }));
    }

    handleCardClick(event) {
        if (!this.timerId) {
            this.startTimer();
        }

        if (this.isChecking) {
            return;
        }
        const cardId = event.detail;
        const clickedCard = this.cards.find(card => card.id === cardId);

        if (clickedCard.isMatched) {
            return;
        }
        if (this.selectedCards.includes(cardId)) {
            return;
        }

        this.cards = this.cards.map(card =>
            card.id === cardId ? { ...card, isFlipped: true } : card
        );
        this.selectedCards.push(cardId);

        if (this.selectedCards.length === 2) {
            this.moves++;
            this.checkMatch();
        }
    }

    checkMatch() {
        const [firstId, secondId] = this.selectedCards;
        const firstCard = this.cards.find(card => card.id === firstId);
        const secondCard = this.cards.find(card => card.id === secondId);

        if (firstCard.color === secondCard.color) {
            this.cards = this.cards.map(card => card.id === firstId || card.id === secondId ? { ...card, isMatched: true } : card);
            this.selectedCards = [];

            if (this.cards.every(card => card.isMatched)) {
                clearInterval(this.timerId);
                this.gameWon = true;
                this.showWinModal = true;
            }

        } else {
            this.isChecking = true;
            setTimeout(() => {
                this.cards = this.cards.map(card => card.id === firstId || card.id === secondId ? { ...card, isFlipped: false } : card);
                this.selectedCards = [];
                this.isChecking = false;
            }, 1000);
        }
    }

    startTimer() {
        this.timerId = setInterval(() => {
            this.time++;
        }, 1000);
    }

    get formattedTime() {
        const minutes = Math.floor(this.time / 60);
        const seconds = this.time % 60;
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }

    handleRestart() {
        clearInterval(this.timerId);
        this.timerId = null;
        this.time = 0;
        this.moves = 0;
        this.selectedCards = [];
        this.gameWon = false;
        this.showWinModal = false;
        this.initCards();
    }
}