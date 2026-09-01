"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TYPES = exports.InMemoryBooksRepository = exports.BooksRepository = void 0;
const inversify_1 = require("inversify");
class BooksRepository {
}
exports.BooksRepository = BooksRepository;
let InMemoryBooksRepository = class InMemoryBooksRepository extends BooksRepository {
    constructor() {
        super(...arguments);
        this.books = [];
    }
    async createBook(book) {
        this.books.push(book);
    }
    async getBook(id) {
        return this.books.find(b => b.id === id) || null;
    }
    async getBooks() {
        return [...this.books];
    }
    async updateBook(id, updatedBook) {
        const index = this.books.findIndex(b => b.id === id);
        if (index === -1) {
            throw new Error(`Книга с ID ${id} не найдена`);
        }
        this.books[index] = updatedBook;
    }
    async deleteBook(id) {
        const index = this.books.findIndex(b => b.id === id);
        if (index === -1) {
            throw new Error(`Книга с ID ${id} не найдена`);
        }
        this.books.splice(index, 1);
    }
};
exports.InMemoryBooksRepository = InMemoryBooksRepository;
exports.InMemoryBooksRepository = InMemoryBooksRepository = __decorate([
    (0, inversify_1.injectable)()
], InMemoryBooksRepository);
exports.TYPES = {
    BooksRepository: Symbol.for('BooksRepository')
};
//# sourceMappingURL=books.repository.js.map