import { injectable } from 'inversify';
import { Book } from '../interfaces/book.interface';

export abstract class BooksRepository {
    abstract createBook(book: Book): Promise<void>;
    abstract getBook(id: string): Promise<Book | null>;
    abstract getBooks(): Promise<Book[]>;
    abstract updateBook(id: string, updatedBook: Book): Promise<void>;
    abstract deleteBook(id: string): Promise<void>;
}

@injectable()
export class InMemoryBooksRepository extends BooksRepository {
    private books: Book[] = [];

    async createBook(book: Book): Promise<void> {
        this.books.push(book);
    }

    async getBook(id: string): Promise<Book | null> {
        return this.books.find(b => b.id === id) || null;
    }

    async getBooks(): Promise<Book[]> {
        return [...this.books];
    }

    async updateBook(id: string, updatedBook: Book): Promise<void> {
        const index = this.books.findIndex(b => b.id === id);
        if (index === -1) {
            throw new Error(`Книга с ID ${id} не найдена`);
        }
        this.books[index] = updatedBook;
    }

    async deleteBook(id: string): Promise<void> {
        const index = this.books.findIndex(b => b.id === id);
        if (index === -1) {
            throw new Error(`Книга с ID ${id} не найдена`);
        }
        this.books.splice(index, 1);
    }
}