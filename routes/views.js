const express = require('express');
const router = express.Router();
const upload = require('../middlewares/upload');
const Book = require('../models/Book');
const fs = require('fs');

const renderWithLayout = (res, template, data = {}) => {
    res.render('layout', {
        title: data.title || 'Библиотека',
        content: require('ejs').render(
            require('fs').readFileSync(`./views/${template}.ejs`, 'utf8'),
            { locals: data }
        )
    });
};

router.get('/books', async (req, res) => {
    try {
        const books = await Book.find();
        renderWithLayout(res, 'index', {
            title: 'Все книги',
            books: books
        });
    } catch (error) {
        renderWithLayout(res, 'index', {
            title: 'Все книги',
            books: [],
            error: 'Ошибка загрузки книг'
        });
    }
});

router.get('/books/create', (req, res) => {
    renderWithLayout(res, 'create', {
        title: 'Создать книгу'
    });
});

router.post('/books', upload.single('fileBook'), async (req, res) => {
    try {
        const { title, authors, description, favorite, fileCover } = req.body;
        
        if (!title || title.trim() === '') {
            return renderWithLayout(res, 'create', {
                title: 'Создать книгу',
                error: 'Название книги обязательно',
                book: req.body
            });
        }
        
        const newBook = new Book({
            title: title.trim(),
            authors: authors || '',
            description: description || '',
            favorite: favorite === 'true' ? 'true' : 'false',
            fileCover: fileCover || '',
            fileName: req.file ? req.file.originalname : '',
            fileBook: req.file ? req.file.path : ''
        });
        
        await newBook.save();
        res.redirect('/books');
    } catch (error) {
        renderWithLayout(res, 'create', {
            title: 'Создать книгу',
            error: error.message,
            book: req.body
        });
    }
});

router.get('/books/:id', async (req, res) => {
    try {
        const book = await Book.findOne({ id: req.params.id });
        
        if (!book) {
            return renderWithLayout(res, 'view', {
                title: 'Книга не найдена',
                error: 'Книга с таким ID не найдена'
            });
        }
        
        renderWithLayout(res, 'view', {
            title: book.title,
            book: book,
            views: 0 
        });
    } catch (error) {
        renderWithLayout(res, 'view', {
            title: 'Ошибка',
            error: error.message
        });
    }
});

router.get('/books/:id/update', async (req, res) => {
    try {
        const book = await Book.findOne({ id: req.params.id });
        
        if (!book) {
            return renderWithLayout(res, 'update', {
                title: 'Редактирование',
                error: 'Книга не найдена'
            });
        }
        
        renderWithLayout(res, 'update', {
            title: `Редактировать: ${book.title}`,
            book: book
        });
    } catch (error) {
        renderWithLayout(res, 'update', {
            title: 'Редактирование',
            error: error.message
        });
    }
});

router.post('/books/:id/update', upload.single('fileBook'), async (req, res) => {
    try {
        const { id } = req.params;
        const { title, authors, description, favorite, fileCover } = req.body;
        
        const book = await Book.findOne({ id: id });
        
        if (!book) {
            return res.redirect('/books');
        }
        
        if (!title || title.trim() === '') {
            return renderWithLayout(res, 'update', {
                title: 'Редактирование',
                error: 'Название книги обязательно',
                book: book
            });
        }
        
        book.title = title.trim();
        book.authors = authors || book.authors;
        book.description = description || book.description;
        book.favorite = favorite === 'true' ? 'true' : 'false';
        book.fileCover = fileCover || book.fileCover;
        
        if (req.file) {
            book.fileName = req.file.originalname;
            book.fileBook = req.file.path;
        }
        
        await book.save();
        res.redirect(`/books/${id}`);
    } catch (error) {
        const book = await Book.findOne({ id: req.params.id });
        renderWithLayout(res, 'update', {
            title: 'Редактирование',
            error: error.message,
            book: book
        });
    }
});

router.post('/books/:id/delete', async (req, res) => {
    try {
        const { id } = req.params;
        const book = await Book.findOneAndDelete({ id: id });
        
        if (book && book.fileBook && fs.existsSync(book.fileBook)) {
            fs.unlinkSync(book.fileBook);
        }
        
        res.redirect('/books');
    } catch (error) {
        console.error('Ошибка при удалении:', error);
        res.redirect('/books');
    }
});

router.get('/books/:id', async (req, res) => {
    try {
        const book = await Book.findOne({ id: req.params.id });
        
        if (!book) {
            return renderWithLayout(res, 'view', {
                title: 'Книга не найдена',
                error: 'Книга с таким ID не найдена'
            });
        }
        
        const comments = await Comment.find({ bookId: book.id })
            .sort({ createdAt: -1 })
            .limit(50);
        
        renderWithLayout(res, 'view', {
            title: book.title,
            book: book,
            views: 0,
            comments: comments,
            user: req.user || null
        });
    } catch (error) {
        renderWithLayout(res, 'view', {
            title: 'Ошибка',
            error: error.message
        });
    }
});

module.exports = router;