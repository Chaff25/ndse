"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookService = void 0;
class BookService {
    constructor(repository) {
        this.repository = repository;
    }
    async createBook(data) {
        const book = {
            ...data,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        await this.repository.createBook(book);
        return book;
    }
    async getBook(id) {
        return await this.repository.getBook(id);
    }
    async getBooks() {
        return await this.repository.getBooks();
    }
    async updateBook(id, data) {
        const existingBook = await this.repository.getBook(id);
        if (!existingBook) {
            throw new Error(`Книга с ID ${id} не найдена`);
        }
        const updatedBook = {
            ...existingBook,
            ...data,
            updatedAt: new Date().toISOString()
        };
        await this.repository.updateBook(id, updatedBook);
        return updatedBook;
    }
    async deleteBook(id) {
        const existingBook = await this.repository.getBook(id);
        if (!existingBook) {
            throw new Error(`Книга с ID ${id} не найдена`);
        }
        await this.repository.deleteBook(id);
    }
}
exports.BookService = BookService;
//# sourceMappingURL=book.service.js.map