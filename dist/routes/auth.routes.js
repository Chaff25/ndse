"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("../controllers/auth.controller");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const router = (0, express_1.Router)();
const authController = new auth_controller_1.AuthController();
router.post('/signup', authController.signup.bind(authController));
router.post('/signin', authController.signin.bind(authController));
router.post('/logout', auth_middleware_1.isAuthenticated, authController.logout.bind(authController));
router.get('/me', auth_middleware_1.isAuthenticated, authController.getMe.bind(authController));
exports.default = router;
//# sourceMappingURL=auth.routes.js.map