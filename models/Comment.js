const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
    bookId: {
        type: String,
        required: true,
        index: true
    },
    userName: {
        type: String,
        required: true
    },
    text: {
        type: String,
        required: true,
        trim: true,
        minlength: [1, 'Комментарий не может быть пустым']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

commentSchema.index({ bookId: 1, createdAt: -1 });

const Comment = mongoose.model('Comment', commentSchema);

module.exports = Comment;