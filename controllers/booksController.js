const books = require('../data/books');
const path = require('path');
const axios = require('axios'); 

const getBooks = (req, res) => {
    res.json(books);
};

const getBookById = (req, res) => {
    const { id } = req.params;
    const book = books.find(b => b.id === id);
    
    if (!book) {
        return res.status(404).json({ message: 'Книга не найдена' });
    }
    
    res.json(book);
};

const getBookByIdWithCounter = async (req, res) => {
    const { id } = req.params;
    const book = books.find(b => b.id === id);
    
    if (!book) {
        return res.status(404).json({ message: 'Книга не найдена' });
    }
    
    try {
        const counterServiceUrl = process.env.COUNTER_SERVICE_URL || 'http://counter-service:3001';
        await axios.post(`${counterServiceUrl}/counter/${id}/incr`);
    } catch (error) {
        console.error('Error updating counter:', error.message);
    }
    
    let count = 0;
    try {
        const counterServiceUrl = process.env.COUNTER_SERVICE_URL || 'http://counter-service:3001';
        const response = await axios.get(`${counterServiceUrl}/counter/${id}`);
        count = response.data.count;
    } catch (error) {
        console.error('Error getting counter:', error.message);
    }
    
    res.json({ 
        ...book, 
        views: count 
    });
};

const createBook = (req, res) => {
    const { title, description, authors, favorite, fileCover, fileName } = req.body;
    const fileData = req.file ? {
        fileBook: req.file.path,
        fileName: req.file.originalname
    } : {
        fileBook: '',
        fileName: fileName || ''
    };

    const newBook = {
        id: Date.now().toString(),
        title,
        description,
        authors,
        favorite: favorite === 'true' || favorite === true,
        fileCover: fileCover || '',
        fileName: fileData.fileName,
        fileBook: fileData.fileBook
    };
    
    books.push(newBook);
    res.status(201).json(newBook);
};

const updateBook = (req, res) => {
    const { id } = req.params;
    const { title, description, authors, favorite, fileCover, fileName } = req.body;
    
    const bookIndex = books.findIndex(b => b.id === id);
    
    if (bookIndex === -1) {
        return res.status(404).json({ message: 'Книга не найдена' });
    }

    const fileData = req.file ? {
        fileBook: req.file.path,
        fileName: req.file.originalname
    } : {};

    books[bookIndex] = {
        ...books[bookIndex],
        title: title || books[bookIndex].title,
        description: description || books[bookIndex].description,
        authors: authors || books[bookIndex].authors,
        favorite: favorite !== undefined ? (favorite === 'true' || favorite === true) : books[bookIndex].favorite,
        fileCover: fileCover || books[bookIndex].fileCover,
        fileName: fileData.fileName || fileName || books[bookIndex].fileName,
        fileBook: fileData.fileBook || books[bookIndex].fileBook
    };
    
    res.json(books[bookIndex]);
};

const deleteBook = (req, res) => {
    const { id } = req.params;
    const bookIndex = books.findIndex(b => b.id === id);
    
    if (bookIndex === -1) {
        return res.status(404).json({ message: 'Книга не найдена' });
    }
    
    books.splice(bookIndex, 1);
    res.send('ok');
};

const downloadBook = (req, res) => {
    const { id } = req.params;
    const book = books.find(b => b.id === id);
    
    if (!book) {
        return res.status(404).json({ message: 'Книга не найдена' });
    }
    
    if (!book.fileBook) {
        return res.status(404).json({ message: 'Файл книги не найден' });
    }
    
    res.download(book.fileBook, book.fileName || 'book.pdf', (err) => {
        if (err) {
            console.error('Ошибка при скачивании файла:', err);
            res.status(500).json({ message: 'Ошибка при скачивании файла' });
        }
    });
};

module.exports = {
    getBooks,
    getBookById,
    getBookByIdWithCounter,
    createBook,
    updateBook,
    deleteBook,
    downloadBook   
};