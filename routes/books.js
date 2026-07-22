const express = require('express');
const router = express.Router();
const booksController = require('../controllers/booksController');
const upload = require('../middlewares/upload');
const { isAuthenticatedAPI } = require('../middlewares/auth');

router.get('/', booksController.getBooks);

router.get('/:id', booksController.getBookById);

router.post('/', upload.single('fileBook'), booksController.createBook);

router.put('/:id', upload.single('fileBook'), booksController.updateBook);

router.delete('/:id', booksController.deleteBook);

router.get('/:id/download', booksController.downloadBook);

router.get('/:id/comments', booksController.getComments);

router.post('/:id/comments', isAuthenticatedAPI, booksController.addComment);

module.exports = router;