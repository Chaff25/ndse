import { Book } from '../interfaces/book.interface';
export declare abstract class BooksRepository {
    abstract createBook(book: Book): void;
    abstract getBook(id: string): Book | null;
    abstract getBooks(): Book[];
    abstract updateBook(id: string, updatedBook: Book): void;
    abstract deleteBook(id: string): void;
}
export declare class InMemoryBooksRepository extends BooksRepository {
    private books;
    createBook(book: Book): void;
    getBook(id: string): Book | null;
    getBooks(): Book[];
    updateBook(id: string, updatedBook: Book): void;
    deleteBook(id: string): void;
}
//# sourceMappingURL=books.repository.d.ts.map