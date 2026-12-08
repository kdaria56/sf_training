import { LightningElement, api } from 'lwc';

export default class MemoryGameCard extends LightningElement {

    @api card;

    get cardStyle() {
        if (!this.card.isFlipped) {
            return 'background-color: #CBD5E1;';
        }
        return `background-color: ${this.card.color};`;
    }

    handleClick() {
        this.dispatchEvent(new CustomEvent('cardclick', { detail: this.card.id }));
    }

}