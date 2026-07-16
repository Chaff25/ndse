const books = require('../data/books');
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

const createBook = (req, res) => {
    const { title, description, authors, favorite, fileCover, fileName } = req.body;
    
    const newBook = {
        id: Date.now().toString(),
        title,
        description,
        authors,
        favorite: favorite || 'false',
        fileCover: fileCover || '',
        fileName: fileName || ''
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
    
    books[bookIndex] = {
        ...books[bookIndex],
        title: title || books[bookIndex].title,
        description: description || books[bookIndex].description,
        authors: authors || books[bookIndex].authors,
        favorite: favorite || books[bookIndex].favorite,
        fileCover: fileCover || books[bookIndex].fileCover,
        fileName: fileName || books[bookIndex].fileName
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

module.exports = {
    getBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
};