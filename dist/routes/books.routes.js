"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const books_controller_1 = require("../controllers/books.controller");
const router = (0, express_1.Router)();
const booksController = new books_controller_1.BooksController();
router.get('/', booksController.getBooks.bind(booksController));
router.get('/:id', booksController.getBookById.bind(booksController));
router.post('/', booksController.createBook.bind(booksController));
router.put('/:id', booksController.updateBook.bind(booksController));
router.delete('/:id', booksController.deleteBook.bind(booksController));
exports.default = router;
//# sourceMappingURL=books.routes.js.map