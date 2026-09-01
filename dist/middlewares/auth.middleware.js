"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isAuthenticated = void 0;
const isAuthenticated = (req, res, next) => {
    if (req.isAuthenticated()) {
        next();
        return;
    }
    res.status(401).json({
        error: 'Не авторизован',
        status: 'error'
    });
};
exports.isAuthenticated = isAuthenticated;
//# sourceMappingURL=auth.middleware.js.map