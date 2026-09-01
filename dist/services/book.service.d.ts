import { Book, CreateBookDTO, UpdateBookDTO } from '../interfaces/book.interface';
import { BooksRepository } from '../repositories/books.repository';
export declare class BookService {
    private repository;
    constructor(repository: BooksRepository);
    createBook(data: CreateBookDTO): Promise<Book>;
    getBook(id: string): Promise<Book | null>;
    getBooks(): Promise<Book[]>;
    updateBook(id: string, data: UpdateBookDTO): Promise<Book>;
    deleteBook(id: string): Promise<void>;
}
//# sourceMappingURL=book.service.d.ts.map