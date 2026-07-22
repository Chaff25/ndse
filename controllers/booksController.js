const books = require('../data/books');
const path = require('path');
const axios = require('axios'); 

const Book = require('../models/Book');
const Comment = require('../models/Comment');

const getBooks = async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getBookById = async (req, res) => {
    try {
        const { id } = req.params;
        const book = await Book.findOne({ id: id });
        
        if (!book) {
            return res.status(404).json({ message: 'Книга не найдена' });
        }
        
        res.json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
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

const createBook = async (req, res) => {
    try {
        const { title, description, authors, favorite, fileCover, fileName } = req.body;
        
        if (!title || title.trim() === '') {
            return res.status(400).json({ message: 'Название книги обязательно' });
        }
        
        const newBook = new Book({
            title: title.trim(),
            description: description || '',
            authors: authors || '',
            favorite: favorite || 'false',
            fileCover: fileCover || '',
            fileName: fileName || ''
        });
        
        await newBook.save();
        res.status(201).json(newBook);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const updateBook = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, authors, favorite, fileCover, fileName } = req.body;
        
        const book = await Book.findOne({ id: id });
        
        if (!book) {
            return res.status(404).json({ message: 'Книга не найдена' });
        }
        
        if (title && title.trim() !== '') {
            book.title = title.trim();
        }
        if (description !== undefined) {
            book.description = description;
        }
        if (authors !== undefined) {
            book.authors = authors;
        }
        if (favorite !== undefined) {
            book.favorite = favorite;
        }
        if (fileCover !== undefined) {
            book.fileCover = fileCover;
        }
        if (fileName !== undefined) {
            book.fileName = fileName;
        }
        
        await book.save();
        res.json(book);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteBook = async (req, res) => {
    try {
        const { id } = req.params;
        const book = await Book.findOneAndDelete({ id: id });
        
        if (!book) {
            return res.status(404).json({ message: 'Книга не найдена' });
        }
        
        res.send('ok');
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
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

const getComments = async (req, res) => {
    try {
        const { id } = req.params;
        const comments = await Comment.find({ bookId: id })
            .sort({ createdAt: -1 })
            .limit(100);
        res.json(comments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addComment = async (req, res) => {
    try {
        const { id } = req.params;
        const { text } = req.body;
        
        if (!text || text.trim() === '') {
            return res.status(400).json({ message: 'Текст комментария не может быть пустым' });
        }
        
        const userName = req.user ? req.user.name : 'Аноним';
        
        const comment = new Comment({
            bookId: id,
            userName,
            text: text.trim()
        });
        
        await comment.save();
        
        const io = req.app.get('io');
        io.to(`book-${id}`).emit('new-comment', {
            id: comment._id,
            bookId: comment.bookId,
            userName: comment.userName,
            text: comment.text,
            createdAt: comment.createdAt
        });
        
        res.status(201).json(comment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook,
    downloadBook,
    getComments,
    addComment
};