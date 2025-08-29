import './styles/app.scss';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


import { BookForm } from './scripts/BookForm';

document.addEventListener('DOMContentLoaded', () => {
    new BookForm();
})
