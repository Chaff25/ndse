import { Request, Response, NextFunction } from 'express';
import { container } from '../container/container';
import { BooksRepository } from '../repositories/books.repository';

export class BooksController {
    async getBooks(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const repo = container.get(BooksRepository);
            const books = await repo.getBooks();
            res.json(books);
        } catch (error) {
            next(error);
        }
    }

    async getBookById(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const id = req.params.id as string; 
            const repo = container.get(BooksRepository);
            const book = await repo.getBook(id);
            
            if (!book) {
                res.status(404).json({ message: 'Книга не найдена' });
                return;
            }
            
            res.json(book);
        } catch (error) {
            next(error);
        }
    }

    async createBook(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { title, description, authors, favorite, fileCover, fileName, fileBook } = req.body;
            
            if (!title || title.trim() === '') {
                res.status(400).json({ message: 'Название книги обязательно' });
                return;
            }
            
            const repo = container.get(BooksRepository);
            const newBook = {
                id: Date.now().toString(),
                title: title.trim(),
                description: description || '',
                authors: authors || '',
                favorite: favorite || 'false',
                fileCover: fileCover || '',
                fileName: fileName || '',
                fileBook: fileBook || '',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            
            await repo.createBook(newBook);
            res.status(201).json(newBook);
        } catch (error) {
            next(error);
        }
    }

    async updateBook(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const id = req.params.id as string; 
            const { title, description, authors, favorite, fileCover, fileName, fileBook } = req.body;
            
            const repo = container.get(BooksRepository);
            const existingBook = await repo.getBook(id);
            
            if (!existingBook) {
                res.status(404).json({ message: 'Книга не найдена' });
                return;
            }
            
            const updatedBook = {
                ...existingBook,
                title: title || existingBook.title,
                description: description || existingBook.description,
                authors: authors || existingBook.authors,
                favorite: favorite || existingBook.favorite,
                fileCover: fileCover || existingBook.fileCover,
                fileName: fileName || existingBook.fileName,
                fileBook: fileBook || existingBook.fileBook,
                updatedAt: new Date().toISOString()
            };
            
            await repo.updateBook(id, updatedBook);
            res.json(updatedBook);
        } catch (error) {
            next(error);
        }
    }

    async deleteBook(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const id = req.params.id as string;
            const repo = container.get(BooksRepository);
            const existingBook = await repo.getBook(id);
            
            if (!existingBook) {
                res.status(404).json({ message: 'Книга не найдена' });
                return;
            }
            
            await repo.deleteBook(id);
            res.send('ok');
        } catch (error) {
            next(error);
        }
    }
}