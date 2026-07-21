const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', './views');

app.use(express.json());
app.use(express.urlencoded({ extended: true })); 
app.use(express.static('public')); 
app.use('/uploads', express.static('uploads')); 

const booksRouter = require('./routes/books');
app.use('/api/books', booksRouter);

const viewsRouter = require('./routes/views');
app.use('/', viewsRouter);

app.get('/', (req, res) => {
    res.redirect('/books');
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Что-то пошло не так!');
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
    console.log(`Перейдите на http://localhost:${PORT}/books`);
});