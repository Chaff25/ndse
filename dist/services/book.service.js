"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookService = void 0;
/**
 * @class BookService
 */
class BookService {
    constructor(repository) {
        this.repository = repository;
    }
    /**
     * @param {CreateBookDTO} data
     * @returns {Book}
     */
    createBook(data) {
        const book = {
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
    getBook(id) {
        return this.repository.getBook(id);
    }
    /**
     * @returns {Book[]}
     */
    getBooks() {
        return this.repository.getBooks();
    }
    /**
     * @param {string} id
     * @param {UpdateBookDTO} data
     * @returns {Book}
     * @throws {Error}
     */
    updateBook(id, data) {
        const existingBook = this.repository.getBook(id);
        if (!existingBook) {
            throw new Error(`Книга с ID ${id} не найдена`);
        }
        const updatedBook = {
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
    deleteBook(id) {
        const existingBook = this.repository.getBook(id);
        if (!existingBook) {
            throw new Error(`Книга с ID ${id} не найдена`);
        }
        this.repository.deleteBook(id);
    }
}
exports.BookService = BookService;
//# sourceMappingURL=book.service.js.map