const Comment = require('../models/Comment');

module.exports = (io) => {
    io.on('connection', (socket) => {
        console.log(`🟢 Пользователь подключился: ${socket.id}`);

        socket.on('join-book', (bookId) => {
            socket.join(`book-${bookId}`);
            console.log(`📚 Пользователь присоединился к комнате book-${bookId}`);
        });

        socket.on('leave-book', (bookId) => {
            socket.leave(`book-${bookId}`);
            console.log(`📚 Пользователь покинул комнату book-${bookId}`);
        });

        socket.on('get-comments', async (bookId, callback) => {
            try {
                const comments = await Comment.find({ bookId })
                    .sort({ createdAt: -1 })
                    .limit(100);
                callback(comments);
            } catch (error) {
                console.error('Ошибка получения комментариев:', error);
                callback([]);
            }
        });

        socket.on('add-comment', async (data) => {
            try {
                const { bookId, userName, text } = data;
                
                const newComment = new Comment({
                    bookId,
                    userName: userName || 'Аноним',
                    text: text.trim()
                });
                
                await newComment.save();
                
                io.to(`book-${bookId}`).emit('new-comment', {
                    id: newComment._id,
                    bookId: newComment.bookId,
                    userName: newComment.userName,
                    text: newComment.text,
                    createdAt: newComment.createdAt
                });
                
                console.log(`💬 Новый комментарий к книге ${bookId}: ${text.substring(0, 30)}...`);
            } catch (error) {
                console.error('Ошибка сохранения комментария:', error);
                socket.emit('comment-error', 'Не удалось сохранить комментарий');
            }
        });

        socket.on('disconnect', () => {
            console.log(`🔴 Пользователь отключился: ${socket.id}`);
        });
    });
};