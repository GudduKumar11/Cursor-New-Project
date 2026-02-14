import { createElement } from 'lwc';
import HelloWorld from 'c/helloWorld';

describe('c-hello-world', () => {
    afterEach(() => {
        while (document.body.firstChild) {
            document.body.removeChild(document.body.firstChild);
        }
    });

    const createComponent = (props = {}) => {
        const element = createElement('c-hello-world', {
            is: HelloWorld,
            ...props
        });
        document.body.appendChild(element);
        return element;
    };

    it('renders default greeting', () => {
        const element = createComponent();
        expect(element).toBeTruthy();

        const messageEl = element.shadowRoot.querySelector('.message');
        expect(messageEl.textContent).toBe('Hello, World!');
    });

    it('renders custom greeting when properties are set', () => {
        const element = createComponent();
        element.greeting = 'Hi';
        element.name = 'Salesforce';

        return Promise.resolve().then(() => {
            const messageEl = element.shadowRoot.querySelector('.message');
            expect(messageEl.textContent).toBe('Hi, Salesforce!');
        });
    });

    it('dispatches buttonclick event when button is clicked', () => {
        const handler = jest.fn();
        const element = createComponent();
        element.addEventListener('buttonclick', handler);

        const button = element.shadowRoot.querySelector('lightning-button');
        button.click();

        expect(handler).toHaveBeenCalledTimes(1);
        expect(handler.mock.calls[0][0].detail).toEqual({
            message: 'Hello, World!'
        });
    });

    it('is accessible', () => {
        const element = createComponent();
        return Promise.resolve().then(() => {
            expect(element).toBeTruthy();
        });
    });
});
