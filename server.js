const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const passport = require('./config/passport');
const connectDB = require('./config/db');
const http = require('http');          
const socketIO = require('socket.io'); 

const app = express();
const server = http.createServer(app);  
const io = socketIO(server);           

const PORT = process.env.PORT || 3000;

connectDB();

app.set('view engine', 'ejs');
app.set('views', './views');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

app.use(session({
    secret: process.env.SESSION_SECRET || 'your-secret-key-change-in-production',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: process.env.NODE_ENV === 'production',
        maxAge: 24 * 60 * 60 * 1000
    }
}));

app.use(passport.initialize());
app.use(passport.session());

app.use(flash());

app.use((req, res, next) => {
    res.locals.user = req.user || null;
    res.locals.error = req.flash('error');
    res.locals.success = req.flash('success');
    next();
});

app.use((req, res, next) => {
    req.io = io; 
    next();
});

const booksRouter = require('./routes/books');
const viewsRouter = require('./routes/views');
const userRouter = require('./routes/user');

app.use('/api/books', booksRouter);
app.use('/', viewsRouter);
app.use('/api/user', userRouter);

app.get('/', (req, res) => {
    res.redirect('/books');
});

const initSocket = require('./socket');
initSocket(io);

app.use((err, req, res, next) => {
    console.error('❌ Ошибка:', err.stack);
    res.status(500).send('Что-то пошло не так!');
});

server.listen(PORT, () => {
    console.log(`🚀 Сервер запущен на порту ${PORT}`);
    console.log(`📚 Перейдите на http://localhost:${PORT}/books`);
    console.log(`🔌 WebSocket сервер готов к работе`);
});