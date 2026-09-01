"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const passport_1 = __importDefault(require("passport"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const user_model_1 = require("../models/user.model");
class AuthController {
    async signup(req, res, next) {
        try {
            const { email, password, name, contactPhone } = req.body;
            if (!email || !password || !name) {
                res.status(400).json({
                    error: 'Email, пароль и имя обязательны',
                    status: 'error'
                });
                return;
            }
            const existingUser = await user_model_1.UserModel.findOne({ email: email.toLowerCase() });
            if (existingUser) {
                res.status(409).json({
                    error: 'Email уже занят',
                    status: 'error'
                });
                return;
            }
            const salt = await bcryptjs_1.default.genSalt(10);
            const passwordHash = await bcryptjs_1.default.hash(password, salt);
            const user = new user_model_1.UserModel({
                email: email.toLowerCase(),
                passwordHash,
                name,
                contactPhone: contactPhone || ''
            });
            await user.save();
            res.status(201).json({
                data: {
                    id: user._id,
                    email: user.email,
                    name: user.name,
                    contactPhone: user.contactPhone
                },
                status: 'ok'
            });
        }
        catch (error) {
            next(error);
        }
    }
    async signin(req, res, next) {
        passport_1.default.authenticate('local', (err, user, info) => {
            if (err) {
                res.status(500).json({
                    error: 'Внутренняя ошибка сервера',
                    status: 'error'
                });
                return;
            }
            if (!user) {
                res.status(401).json({
                    error: 'Неверный логин или пароль',
                    status: 'error'
                });
                return;
            }
            req.logIn(user, (err) => {
                if (err) {
                    res.status(500).json({
                        error: 'Ошибка при входе',
                        status: 'error'
                    });
                    return;
                }
                res.json({
                    data: {
                        id: user._id,
                        email: user.email,
                        name: user.name,
                        contactPhone: user.contactPhone
                    },
                    status: 'ok'
                });
            });
        })(req, res, next);
    }
    async logout(req, res, next) {
        req.logout((err) => {
            if (err) {
                res.status(500).json({
                    error: 'Ошибка при выходе',
                    status: 'error'
                });
                return;
            }
            res.json({
                status: 'ok',
                message: 'Вы вышли из системы'
            });
        });
    }
    async getMe(req, res, next) {
        if (!req.user) {
            res.status(401).json({
                error: 'Не авторизован',
                status: 'error'
            });
            return;
        }
        const user = req.user;
        res.json({
            data: {
                id: user._id,
                email: user.email,
                name: user.name,
                contactPhone: user.contactPhone
            },
            status: 'ok'
        });
    }
}
exports.AuthController = AuthController;
//# sourceMappingURL=auth.controller.js.map