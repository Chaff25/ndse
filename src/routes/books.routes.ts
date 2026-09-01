import { Router } from 'express';
import { BooksController } from '../controllers/books.controller';

const router = Router();
const booksController = new BooksController();

router.get('/', booksController.getBooks.bind(booksController));

router.get('/:id', booksController.getBookById.bind(booksController));

router.post('/', booksController.createBook.bind(booksController));

router.put('/:id', booksController.updateBook.bind(booksController));

router.delete('/:id', booksController.deleteBook.bind(booksController));

export default router;