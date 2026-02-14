import { LightningElement, api } from 'lwc';

export default class HelloWorld extends LightningElement {
    @api greeting = 'Hello';
    @api name = 'World';

    get displayMessage() {
        return `${this.greeting}, ${this.name}!`;
    }

    handleClick() {
        this.dispatchEvent(new CustomEvent('buttonclick', {
            detail: { message: this.displayMessage },
            bubbles: true,
            composed: true
        }));
    }
}
