const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const booksRouter = require('./routes/books');
app.use('/api/books', booksRouter);

app.post('/api/user/login', (req, res) => {
    res.status(201).json({ 
        id: 1, 
        mail: "test@mail.ru" 
    });
});

app.get('/', (req, res) => {
    res.send('Библиотека API работает!');
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});