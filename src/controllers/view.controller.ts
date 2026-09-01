import { Request, Response } from 'express';
import { container } from '../container/container';
import { BooksRepository } from '../repositories/books.repository';

export class ViewController {
    async renderBooks(req: Request, res: Response): Promise<void> {
        try {
            const repo = container.get(BooksRepository);
            const books = await repo.getBooks();
            
            res.render('index', {
                title: 'Все книги',
                books: books
            });
        } catch (error) {
            console.error('Ошибка загрузки книг:', error);
            res.render('index', {
                title: 'Все книги',
                books: [],
                error: 'Ошибка загрузки книг'
            });
        }
    }

    async renderBookById(req: Request, res: Response): Promise<void> {
        try {
            const id = req.params.id as string;
            const repo = container.get(BooksRepository);
            const book = await repo.getBook(id);
            
            if (!book) {
                res.status(404).render('view', {
                    title: 'Книга не найдена',
                    error: 'Книга с таким ID не найдена'
                });
                return;
            }
            
            res.render('view', {
                title: book.title,
                book: book
            });
        } catch (error) {
            console.error('Ошибка загрузки книги:', error);
            res.status(500).render('view', {
                title: 'Ошибка',
                error: 'Ошибка загрузки книги'
            });
        }
    }

    async renderCreateForm(req: Request, res: Response): Promise<void> {
        res.render('create', {
            title: 'Создать книгу'
        });
    }

    async renderUpdateForm(req: Request, res: Response): Promise<void> {
        try {
            const id = req.params.id as string;
            const repo = container.get(BooksRepository);
            const book = await repo.getBook(id);
            
            if (!book) {
                res.status(404).render('update', {
                    title: 'Редактирование',
                    error: 'Книга не найдена'
                });
                return;
            }
            
            res.render('update', {
                title: `Редактировать: ${book.title}`,
                book: book
            });
        } catch (error) {
            console.error('Ошибка загрузки книги:', error);
            res.status(500).render('update', {
                title: 'Редактирование',
                error: 'Ошибка загрузки книги'
            });
        }
    }
}