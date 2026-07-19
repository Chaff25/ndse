const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const booksRouter = require('./routes/books');
app.use('/api/books', booksRouter);

const userRouter = require('./routes/user');
app.use('/api/user', userRouter);

app.get('/', (req, res) => {
    res.send('Библиотека API работает!');
});

app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        if (err.code === 'FILE_TOO_LARGE') {
            return res.status(400).json({ message: 'Файл слишком большой. Максимальный размер: 10MB' });
        }
        return res.status(400).json({ message: err.message });
    }
    if (err.message === 'Неподдерживаемый формат файла. Используйте PDF, EPUB или TXT') {
        return res.status(400).json({ message: err.message });
    }
    next(err);
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});