import { Book, CreateBookDTO, UpdateBookDTO } from '../interfaces/book.interface';
import { BooksRepository } from '../repositories/books.repository';

export class BookService {
    constructor(private repository: BooksRepository) {}

    async createBook(data: CreateBookDTO): Promise<Book> {
        const book: Book = {
            ...data,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        await this.repository.createBook(book);
        return book;
    }

    async getBook(id: string): Promise<Book | null> {
        return await this.repository.getBook(id);
    }

    async getBooks(): Promise<Book[]> {
        return await this.repository.getBooks();
    }

    async updateBook(id: string, data: UpdateBookDTO): Promise<Book> {
        const existingBook = await this.repository.getBook(id);
        if (!existingBook) {
            throw new Error(`Книга с ID ${id} не найдена`);
        }

        const updatedBook: Book = {
            ...existingBook,
            ...data,
            updatedAt: new Date().toISOString()
        };

        await this.repository.updateBook(id, updatedBook);
        return updatedBook;
    }

    async deleteBook(id: string): Promise<void> {
        const existingBook = await this.repository.getBook(id);
        if (!existingBook) {
            throw new Error(`Книга с ID ${id} не найдена`);
        }
        await this.repository.deleteBook(id);
    }
}