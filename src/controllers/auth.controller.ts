import { Request, Response, NextFunction } from 'express';
import passport from 'passport';
import bcrypt from 'bcryptjs';
import { UserModel } from '../models/user.model';

export class AuthController {
    async signup(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { email, password, name, contactPhone } = req.body;

            if (!email || !password || !name) {
                res.status(400).json({
                    error: 'Email, пароль и имя обязательны',
                    status: 'error'
                });
                return;
            }

            const existingUser = await UserModel.findOne({ email: email.toLowerCase() });
            if (existingUser) {
                res.status(409).json({
                    error: 'Email уже занят',
                    status: 'error'
                });
                return;
            }

            const salt = await bcrypt.genSalt(10);
            const passwordHash = await bcrypt.hash(password, salt);

            const user = new UserModel({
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
        } catch (error) {
            next(error);
        }
    }

    async signin(req: Request, res: Response, next: NextFunction): Promise<void> {
        passport.authenticate('local', (err: any, user: any, info: any) => {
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

    async logout(req: Request, res: Response, next: NextFunction): Promise<void> {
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

    async getMe(req: Request, res: Response, next: NextFunction): Promise<void> {
        if (!req.user) {
            res.status(401).json({
                error: 'Не авторизован',
                status: 'error'
            });
            return;
        }

        const user = req.user as any;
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