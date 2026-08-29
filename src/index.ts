import { Book } from './interfaces/book.interface';
import { InMemoryBooksRepository } from './repositories/books.repository';
import { BookService } from './services/book.service';
import { BookModel } from './models/book.model';

const repository = new InMemoryBooksRepository();
const bookService = new BookService(repository); 

const newBook: Book = {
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

const updatedBook: Book = {
    ...newBook,
    title: 'Война и мир. Том 1',
    updatedAt: new Date().toISOString()
};
repository.updateBook('1', updatedBook);

repository.deleteBook('1');

console.log('✅ Все операции выполнены успешно!');

const bookFromDTO = BookModel.create({
    title: 'Преступление и наказание',
    description: 'Социально-психологический роман',
    authors: 'Фёдор Достоевский',
    favorite: 'false'
});
console.log('📚 Книга из DTO:', bookFromDTO);