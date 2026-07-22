const isAuthenticated = (req, res, next) => {
    if (req.isAuthenticated()) {
        return next();
    }
    res.redirect('/api/user/login');
};

const isNotAuthenticated = (req, res, next) => {
    if (!req.isAuthenticated()) {
        return next();
    }
    res.redirect('/api/user/me');
};

const isAuthenticatedAPI = (req, res, next) => {
    if (req.isAuthenticated()) {
        return next();
    }
    res.status(401).json({ message: 'Не авторизован' });
};

module.exports = {
    isAuthenticated,
    isNotAuthenticated,
    isAuthenticatedAPI
};