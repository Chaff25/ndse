import { Book } from '../interfaces/book.interface';
export declare abstract class BooksRepository {
    abstract createBook(book: Book): Promise<void>;
    abstract getBook(id: string): Promise<Book | null>;
    abstract getBooks(): Promise<Book[]>;
    abstract updateBook(id: string, updatedBook: Book): Promise<void>;
    abstract deleteBook(id: string): Promise<void>;
}
export declare class MongoBooksRepository extends BooksRepository {
    private mapToBook;
    createBook(book: Book): Promise<void>;
    getBook(id: string): Promise<Book | null>;
    getBooks(): Promise<Book[]>;
    updateBook(id: string, updatedBook: Book): Promise<void>;
    deleteBook(id: string): Promise<void>;
}
export declare class InMemoryBooksRepository extends BooksRepository {
    private books;
    createBook(book: Book): Promise<void>;
    getBook(id: string): Promise<Book | null>;
    getBooks(): Promise<Book[]>;
    updateBook(id: string, updatedBook: Book): Promise<void>;
    deleteBook(id: string): Promise<void>;
}
//# sourceMappingURL=books.repository.d.ts.map