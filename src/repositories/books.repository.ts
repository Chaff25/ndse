import { Book } from '../interfaces/book.interface';

export abstract class BooksRepository {
    abstract createBook(book: Book): void;
    abstract getBook(id: string): Book | null;
    abstract getBooks(): Book[];
    abstract updateBook(id: string, updatedBook: Book): void;
    abstract deleteBook(id: string): void;
}

export class InMemoryBooksRepository extends BooksRepository {
    private books: Book[] = [];

    createBook(book: Book): void {
        this.books.push(book);
    }

    getBook(id: string): Book | null {
        return this.books.find(b => b.id === id) || null;
    }

    getBooks(): Book[] {
        return [...this.books];
    }

    updateBook(id: string, updatedBook: Book): void {
        const index = this.books.findIndex(b => b.id === id);
        if (index === -1) {
            throw new Error(`Книга с ID ${id} не найдена`);
        }
        this.books[index] = updatedBook;
    }

    deleteBook(id: string): void {
        const index = this.books.findIndex(b => b.id === id);
        if (index === -1) {
            throw new Error(`Книга с ID ${id} не найдена`);
        }
        this.books.splice(index, 1);
    }
}