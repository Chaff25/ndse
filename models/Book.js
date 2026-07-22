const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true,
        default: () => Date.now().toString()
    },
    title: {
        type: String,
        required: [true, 'Название книги обязательно'],
        trim: true
    },
    description: {
        type: String,
        default: ''
    },
    authors: {
        type: String,
        default: ''
    },
    favorite: {
        type: String,
        default: 'false'
    },
    fileCover: {
        type: String,
        default: ''
    },
    fileName: {
        type: String,
        default: ''
    }
}, {
    timestamps: true
});

bookSchema.index({ title: 'text' });
bookSchema.index({ authors: 'text' });

const Book = mongoose.model('Book', bookSchema);

module.exports = Book;