import axios from "axios";
import { Book } from "./Book";

export class BookService {
    private apiUrl = 'http://127.0.0.1:8000/api'

    // Boek gegevens toevoegen
    async createBook(book: Book): Promise<any> {
        const response = await axios.post(`${this.apiUrl}/postBook`, book, {
            headers: { 'Content-Type': 'application/json' },
        })
        return response.data
    }

    // Boek gegevens uithalen
    async getBooks(): Promise<any> {
        const response = await axios.get(`${this.apiUrl}/getBooks`)
        return response.data
    }

    // Boek gegevens verwijderen
    async deleteBook(id: number): Promise<any> {
        const response = await axios.delete(`${this.apiUrl}/deleteBook/${id}`)
        return response.data
    }
}
