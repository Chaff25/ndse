import { injectable } from 'inversify';
import { Book } from '../interfaces/book.interface';
import { BookModel, IBook } from '../models/book.model';

export abstract class BooksRepository {
    abstract createBook(book: Book): Promise<void>;
    abstract getBook(id: string): Promise<Book | null>;
    abstract getBooks(): Promise<Book[]>;
    abstract updateBook(id: string, updatedBook: Book): Promise<void>;
    abstract deleteBook(id: string): Promise<void>;
}

@injectable()
export class MongoBooksRepository extends BooksRepository {
    private mapToBook(doc: IBook): Book {
        // Приводим createdAt и updatedAt к Date, если они есть
        const createdAt = (doc as any).createdAt;
        const updatedAt = (doc as any).updatedAt;
        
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

    async createBook(book: Book): Promise<void> {
        const newBook = new BookModel(book);
        await newBook.save();
    }

    async getBook(id: string): Promise<Book | null> {
        const doc = await BookModel.findOne({ id });
        if (!doc) return null;
        return this.mapToBook(doc);
    }

    async getBooks(): Promise<Book[]> {
        const docs = await BookModel.find();
        return docs.map(doc => this.mapToBook(doc));
    }

    async updateBook(id: string, updatedBook: Book): Promise<void> {
        const { id: _, createdAt, ...updateData } = updatedBook;
        await BookModel.findOneAndUpdate(
            { id },
            { ...updateData, updatedAt: new Date() },
            { new: true }
        );
    }

    async deleteBook(id: string): Promise<void> {
        await BookModel.findOneAndDelete({ id });
    }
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