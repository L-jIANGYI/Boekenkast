import { Book } from "./Book"
import { BookService } from "./BookService"

export class BookForm {
    private books: Book[] = []
    private bookService: BookService

    constructor() {
        this.bookService = new BookService()
        this.handleSubmit()
        this.getBooks()
        this.close()
    }

    // Bewerk toevoeg functie
    private async handleSubmit() {
        const button = document.getElementById('submitButton') as HTMLButtonElement
        const closeButton = document.querySelector('#bookModal [data-bs-dismiss="modal"]') as HTMLButtonElement;

        button.addEventListener('click', async (event) => {
            event.preventDefault()

            const book = new Book(
                (document.getElementById('title') as HTMLInputElement).value,
                (document.getElementById('author') as HTMLInputElement).value,
                (document.getElementById('targetGroup') as HTMLInputElement).value,
                parseInt((document.getElementById('year') as HTMLInputElement).value),
                (document.getElementById('category') as HTMLInputElement).value
            );

            const result = await this.bookService.createBook(book);
            closeButton.click();
            this.getBooks()
            this.showAlert(result.message)
        })
    }

    // Boeken gegevens krijgen en show in de tabel
    private async getBooks() {
        const result = await this.bookService.getBooks();
        this.books = result
        this.renderBooks()
    }

    // renderen boeken in de tabel
    private renderBooks() {
        const tableBody = document.getElementById('bookcase');
        const emptyText = document.getElementById('empty') as HTMLElement

        if(this.books.length >= 1) {
            emptyText.style.visibility = 'hidden'
        }else {
            emptyText.style.visibility = 'visible'
        }

        if (!tableBody) return;

        tableBody.innerHTML = '';

        this.books.forEach((book, index) => {
            const tr = document.createElement('tr')

            tr.innerHTML = `
                <td>${index + 1}</td>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.targetGroup}</td>
                <td>${book.publishYear}</td>
                <td>${book.category}</td>
                <td>
                    <i class="bi bi-trash3-fill text-danger" style="cursor: pointer;" data-index="${book.id}"></i>
                </td>
            `;

            tableBody.appendChild(tr);
        });

        // Als kliken, gebruiken van de verwijder functie
        const deleteIcons = tableBody.querySelectorAll('i.bi-trash3-fill');
        deleteIcons.forEach(icon => {
            icon.addEventListener('click', (event) => {
                const target = event.currentTarget as HTMLElement;
                const index = parseInt(target.dataset.index || '-1');
                this.handleDeleteBook(index)
            });
        });
    }

    // Boeken verwijder functie
    private async handleDeleteBook(id: number) {
        const result = await this.bookService.deleteBook(id);

        this.getBooks()
        this.showAlert(result.message)
    }

    // reset formulier
    private close() {
        const form = document.getElementById('bookForm') as HTMLFormElement
        const btns = document.querySelectorAll('.cancel-btn')

        btns.forEach(btn => {
            btn.addEventListener('click', () => {
                form.reset()
            })
        })
    }

    private showAlert(message: string, type: "success" | "danger" = "success") {
        const alertBox = document.getElementById("alertBox") as HTMLElement

        alertBox.classList.add(`alert-${type}`)
        alertBox.textContent = message
        alertBox.style.display = 'block'
        setTimeout(() => alertBox.classList.add('show'), 10)

        setTimeout(() => {
            alertBox.classList.remove('show')
            setTimeout(() => {
                alertBox.style.display = 'none'
            }, 150)
        }, 3000);
    }
}
