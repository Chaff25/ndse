"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryBooksRepository = exports.MongoBooksRepository = exports.BooksRepository = void 0;
const inversify_1 = require("inversify");
const book_model_1 = require("../models/book.model");
class BooksRepository {
}
exports.BooksRepository = BooksRepository;
let MongoBooksRepository = class MongoBooksRepository extends BooksRepository {
    mapToBook(doc) {
        // Приводим createdAt и updatedAt к Date, если они есть
        const createdAt = doc.createdAt;
        const updatedAt = doc.updatedAt;
        return {
            id: doc.id,
            title: doc.title,
            description: doc.description,
            authors: doc.authors,
            favorite: doc.favorite,
            fileCover: doc.fileCover,
            fileName: doc.fileName,
            fileBook: doc.fileBook,
            createdAt: createdAt instanceof Date ? createdAt.toISOString() : undefined,
            updatedAt: updatedAt instanceof Date ? updatedAt.toISOString() : undefined
        };
    }
    async createBook(book) {
        const newBook = new book_model_1.BookModel(book);
        await newBook.save();
    }
    async getBook(id) {
        const doc = await book_model_1.BookModel.findOne({ id });
        if (!doc)
            return null;
        return this.mapToBook(doc);
    }
    async getBooks() {
        const docs = await book_model_1.BookModel.find();
        return docs.map(doc => this.mapToBook(doc));
    }
    async updateBook(id, updatedBook) {
        const { id: _, createdAt, ...updateData } = updatedBook;
        await book_model_1.BookModel.findOneAndUpdate({ id }, { ...updateData, updatedAt: new Date() }, { new: true });
    }
    async deleteBook(id) {
        await book_model_1.BookModel.findOneAndDelete({ id });
    }
};
exports.MongoBooksRepository = MongoBooksRepository;
exports.MongoBooksRepository = MongoBooksRepository = __decorate([
    (0, inversify_1.injectable)()
], MongoBooksRepository);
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
//# sourceMappingURL=books.repository.js.map