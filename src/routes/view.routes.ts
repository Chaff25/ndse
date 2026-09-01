import { Router } from 'express';
import { ViewController } from '../controllers/view.controller';

const router = Router();
const viewController = new ViewController();

router.get('/books', viewController.renderBooks.bind(viewController));

router.get('/books/create', viewController.renderCreateForm.bind(viewController));

router.get('/books/:id', viewController.renderBookById.bind(viewController));

router.get('/books/:id/update', viewController.renderUpdateForm.bind(viewController));

export default router;