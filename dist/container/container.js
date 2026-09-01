"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.container = void 0;
const inversify_1 = require("inversify");
const books_repository_1 = require("../repositories/books.repository");
const container = new inversify_1.Container();
exports.container = container;
container.bind(books_repository_1.BooksRepository).toSelf();
//# sourceMappingURL=container.js.map