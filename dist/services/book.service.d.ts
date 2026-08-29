import { Book, CreateBookDTO, UpdateBookDTO } from '../interfaces/book.interface';
import { BooksRepository } from '../repositories/books.repository';
/**
 * @class BookService
 */
export declare class BookService {
    private repository;
    constructor(repository: BooksRepository);
    /**
     * @param {CreateBookDTO} data
     * @returns {Book}
     */
    createBook(data: CreateBookDTO): Book;
    /**
     * @param {string} id
     * @returns {Book | null}
     */
    getBook(id: string): Book | null;
    /**
     * @returns {Book[]}
     */
    getBooks(): Book[];
    /**
     * @param {string} id
     * @param {UpdateBookDTO} data
     * @returns {Book}
     * @throws {Error}
     */
    updateBook(id: string, data: UpdateBookDTO): Book;
    /**
     * @param {string} id
     * @returns {void}
     * @throws {Error}
     */
    deleteBook(id: string): void;
}
//# sourceMappingURL=book.service.d.ts.map