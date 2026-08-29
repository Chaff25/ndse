"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryBooksRepository = exports.BooksRepository = void 0;
class BooksRepository {
}
exports.BooksRepository = BooksRepository;
class InMemoryBooksRepository extends BooksRepository {
    constructor() {
        super(...arguments);
        this.books = [];
    }
    createBook(book) {
        this.books.push(book);
    }
    getBook(id) {
        return this.books.find(b => b.id === id) || null;
    }
    getBooks() {
        return [...this.books];
    }
    updateBook(id, updatedBook) {
        const index = this.books.findIndex(b => b.id === id);
        if (index === -1) {
            throw new Error(`Книга с ID ${id} не найдена`);
        }
        this.books[index] = updatedBook;
    }
    deleteBook(id) {
        const index = this.books.findIndex(b => b.id === id);
        if (index === -1) {
            throw new Error(`Книга с ID ${id} не найдена`);
        }
        this.books.splice(index, 1);
    }
}
exports.InMemoryBooksRepository = InMemoryBooksRepository;
//# sourceMappingURL=books.repository.js.map