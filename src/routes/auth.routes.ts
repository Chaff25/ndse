import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { isAuthenticated } from '../middlewares/auth.middleware';

const router = Router();
const authController = new AuthController();

router.post('/signup', authController.signup.bind(authController));
router.post('/signin', authController.signin.bind(authController));
router.post('/logout', isAuthenticated, authController.logout.bind(authController));
router.get('/me', isAuthenticated, authController.getMe.bind(authController));

export default router;