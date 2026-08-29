"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const books_repository_1 = require("./repositories/books.repository");
const book_service_1 = require("./services/book.service");
const book_model_1 = require("./models/book.model");
const repository = new books_repository_1.InMemoryBooksRepository();
const bookService = new book_service_1.BookService(repository);
const newBook = {
    id: '1',
    title: 'Война и мир',
    description: 'Роман-эпопея о жизни русского общества',
    authors: 'Лев Толстой',
    favorite: 'true',
    fileCover: 'cover.jpg',
    fileName: 'book.pdf',
    fileBook: 'uploads/book.pdf',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
};
bookService.createBook(newBook);
const books = repository.getBooks();
console.log('📚 Все книги:', books);
const book = repository.getBook('1');
console.log('📖 Найдена книга:', book);
const updatedBook = {
    ...newBook,
    title: 'Война и мир. Том 1',
    updatedAt: new Date().toISOString()
};
repository.updateBook('1', updatedBook);
repository.deleteBook('1');
console.log('✅ Все операции выполнены успешно!');
const bookFromDTO = book_model_1.BookModel.create({
    title: 'Преступление и наказание',
    description: 'Социально-психологический роман',
    authors: 'Фёдор Достоевский',
    favorite: 'false'
});
console.log('📚 Книга из DTO:', bookFromDTO);
//# sourceMappingURL=index.js.map