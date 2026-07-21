const express = require('express');
const router = express.Router();
const upload = require('../middlewares/upload');
const books = require('../data/books');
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

router.get('/books', (req, res) => {
    renderWithLayout(res, 'index', {
        title: 'Все книги',
        books: books
    });
});

router.get('/books/create', (req, res) => {
    renderWithLayout(res, 'create', {
        title: 'Создать книгу'
    });
});

router.post('/books', upload.single('fileBook'), (req, res) => {
    const { title, authors, description, favorite, fileCover } = req.body;
    
    if (!title || title.trim() === '') {
        return renderWithLayout(res, 'create', {
            title: 'Создать книгу',
            error: 'Название книги обязательно',
            book: req.body
        });
    }
    
    const fileData = req.file ? {
        fileBook: req.file.path,
        fileName: req.file.originalname
    } : {
        fileBook: '',
        fileName: ''
    };
    
    const newBook = {
        id: Date.now().toString(),
        title: title.trim(),
        authors: authors || '',
        description: description || '',
        favorite: favorite === 'true',
        fileCover: fileCover || '',
        fileName: fileData.fileName,
        fileBook: fileData.fileBook
    };
    
    books.push(newBook);
    res.redirect('/books');
});

router.get('/books/:id', (req, res) => {
    const book = books.find(b => b.id === req.params.id);
    
    if (!book) {
        return renderWithLayout(res, 'view', {
            title: 'Книга не найдена',
            error: 'Книга с таким ID не найдена'
        });
    }
    
    renderWithLayout(res, 'view', {
        title: book.title,
        book: book
    });
});

router.get('/books/:id/update', (req, res) => {
    const book = books.find(b => b.id === req.params.id);
    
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
});

router.post('/books/:id/update', upload.single('fileBook'), (req, res) => {
    const bookIndex = books.findIndex(b => b.id === req.params.id);
    
    if (bookIndex === -1) {
        return res.redirect('/books');
    }
    
    const { title, authors, description, favorite, fileCover } = req.body;
    
    if (!title || title.trim() === '') {
        return renderWithLayout(res, 'update', {
            title: 'Редактирование',
            error: 'Название книги обязательно',
            book: books[bookIndex]
        });
    }
    
    const fileData = req.file ? {
        fileBook: req.file.path,
        fileName: req.file.originalname
    } : {};
    
    books[bookIndex] = {
        ...books[bookIndex],
        title: title.trim(),
        authors: authors || books[bookIndex].authors,
        description: description || books[bookIndex].description,
        favorite: favorite === 'true',
        fileCover: fileCover || books[bookIndex].fileCover,
        fileName: fileData.fileName || books[bookIndex].fileName,
        fileBook: fileData.fileBook || books[bookIndex].fileBook
    };
    
    res.redirect(`/books/${req.params.id}`);
});

router.post('/books/:id/delete', (req, res) => {
    const bookIndex = books.findIndex(b => b.id === req.params.id);
    
    if (bookIndex !== -1) {
        const book = books[bookIndex];
        if (book.fileBook && fs.existsSync(book.fileBook)) {
            fs.unlinkSync(book.fileBook);
        }
        books.splice(bookIndex, 1);
    }
    
    res.redirect('/books');
});

module.exports = router;