import 'reflect-metadata';
import express, { Request, Response, NextFunction } from 'express';
import session from 'express-session';
import flash from 'connect-flash';
// import passport from './config/passport.config';
// import connectDB from './config/db.config'; 
import { createServer } from 'http';
import { Server } from 'socket.io';

//import authRoutes from './routes/auth.routes';
import booksRoutes from './routes/books.routes';
import userRoutes from './routes/user.routes';

import { container } from './container/container';

const app = express();
const server = createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

// connectDB();

app.set('view engine', 'ejs');
app.set('views', './views');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

app.use(session({
    secret: process.env.SESSION_SECRET || 'your-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: process.env.NODE_ENV === 'production',
        maxAge: 24 * 60 * 60 * 1000
    }
}));

// app.use(passport.initialize());
// app.use(passport.session());
app.use(flash());

app.use((req: Request, res: Response, next: NextFunction) => {
    const reqAny = req as any;
    res.locals.user = reqAny.user || null;
    res.locals.error = reqAny.flash ? reqAny.flash('error') : [];
    res.locals.success = reqAny.flash ? reqAny.flash('success') : [];
    next();
});

//app.use('/api', authRoutes);
app.use('/api/books', booksRoutes);
//app.use('/api/user', userRoutes);

app.get('/', (req, res) => {
    res.redirect('/books');
});

// Socket.IO 
// const initSocket = require('./socket');
// initSocket(io);

server.listen(PORT, () => {
    console.log(`🚀 Сервер запущен на порту ${PORT}`);
    console.log(`📚 http://localhost:${PORT}`);
    console.log('✅ IoC-контейнер инициализирован');
});