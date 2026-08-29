import { Book, CreateBookDTO, UpdateBookDTO } from '../interfaces/book.interface';
import { BooksRepository } from '../repositories/books.repository';

/**
 * @class BookService
 */
export class BookService {
    constructor(private repository: BooksRepository) {}

    /**
     * @param {CreateBookDTO} data 
     * @returns {Book}
     */
    createBook(data: CreateBookDTO): Book {
        const book: Book = {
            ...data,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        this.repository.createBook(book);
        return book;
    }

    /**
     * @param {string} id
     * @returns {Book | null}
     */
    getBook(id: string): Book | null {
        return this.repository.getBook(id);
    }

    /**
     * @returns {Book[]} 
     */
    getBooks(): Book[] {
        return this.repository.getBooks();
    }

    /**
     * @param {string} id 
     * @param {UpdateBookDTO} data
     * @returns {Book}
     * @throws {Error} 
     */
    updateBook(id: string, data: UpdateBookDTO): Book {
        const existingBook = this.repository.getBook(id);
        if (!existingBook) {
            throw new Error(`Книга с ID ${id} не найдена`);
        }

        const updatedBook: Book = {
            ...existingBook,
            ...data,
            updatedAt: new Date().toISOString()
        };

        this.repository.updateBook(id, updatedBook);
        return updatedBook;
    }

    /**
     * @param {string} id
     * @returns {void}
     * @throws {Error}
     */
    deleteBook(id: string): void {
        const existingBook = this.repository.getBook(id);
        if (!existingBook) {
            throw new Error(`Книга с ID ${id} не найдена`);
        }
        this.repository.deleteBook(id);
    }
}