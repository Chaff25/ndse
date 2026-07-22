const User = require('../models/User');
const passport = require('passport');

const getLoginPage = (req, res) => {
    res.render('login', {
        title: 'Вход',
        error: req.flash('error'),
        success: req.flash('success')
    });
};

const getProfilePage = (req, res) => {
    res.render('profile', {
        title: 'Мой профиль',
        user: req.user
    });
};

const loginUser = (req, res, next) => {
    passport.authenticate('local', (err, user, info) => {
        if (err) {
            return next(err);
        }
        
        if (!user) {
            req.flash('error', info.message || 'Ошибка входа');
            return res.redirect('/api/user/login');
        }
        
        req.logIn(user, (err) => {
            if (err) {
                return next(err);
            }
            
            req.flash('success', 'Добро пожаловать!');
            
            if (req.xhr || req.headers.accept?.includes('application/json')) {
                return res.json({
                    success: true,
                    message: 'Вход выполнен успешно',
                    user: {
                        id: user.id,
                        email: user.email,
                        name: user.name
                    }
                });
            }
            
            res.redirect('/api/user/me');
        });
    })(req, res, next);
};

const signupUser = async (req, res) => {
    try {
        const { email, password, name } = req.body;
        
        if (!email || !password || !name) {
            req.flash('error', 'Все поля обязательны для заполнения');
            return res.redirect('/api/user/login');
        }
        
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            req.flash('error', 'Пользователь с таким email уже существует');
            return res.redirect('/api/user/login');
        }
        
        const user = new User({
            email: email.toLowerCase(),
            password,
            name
        });
        
        await user.save();
        
        req.flash('success', 'Регистрация прошла успешно! Войдите в систему.');
        res.redirect('/api/user/login');
        
    } catch (error) {
        console.error('Ошибка регистрации:', error);
        req.flash('error', error.message || 'Ошибка при регистрации');
        res.redirect('/api/user/login');
    }
};

const logoutUser = (req, res) => {
    req.logout((err) => {
        if (err) {
            console.error('Ошибка выхода:', err);
            return res.status(500).json({ message: 'Ошибка при выходе' });
        }
        req.flash('success', 'Вы вышли из системы');
        res.redirect('/api/user/login');
    });
};

module.exports = {
    getLoginPage,
    getProfilePage,
    loginUser,
    signupUser,
    logoutUser
};