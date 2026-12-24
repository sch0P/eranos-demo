import { salutation } from './salutation.js';

document.querySelector('#message').textContent = `${salutation(new Date().getHours())} !`;
