"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const express_1 = __importDefault(require("express"));
const express_session_1 = __importDefault(require("express-session"));
const connect_flash_1 = __importDefault(require("connect-flash"));
// import passport from './config/passport.config';
// import connectDB from './config/db.config'; 
const http_1 = require("http");
const socket_io_1 = require("socket.io");
//import authRoutes from './routes/auth.routes';
const books_routes_1 = __importDefault(require("./routes/books.routes"));
const app = (0, express_1.default)();
const server = (0, http_1.createServer)(app);
const io = new socket_io_1.Server(server);
const PORT = process.env.PORT || 3000;
// connectDB();
app.set('view engine', 'ejs');
app.set('views', './views');
// Middleware
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use(express_1.default.static('public'));
app.use('/uploads', express_1.default.static('uploads'));
app.use((0, express_session_1.default)({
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
app.use((0, connect_flash_1.default)());
app.use((req, res, next) => {
    const reqAny = req;
    res.locals.user = reqAny.user || null;
    res.locals.error = reqAny.flash ? reqAny.flash('error') : [];
    res.locals.success = reqAny.flash ? reqAny.flash('success') : [];
    next();
});
//app.use('/api', authRoutes);
app.use('/api/books', books_routes_1.default);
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
//# sourceMappingURL=server.js.map