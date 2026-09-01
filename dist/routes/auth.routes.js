"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
router.post('/signup', (req, res) => {
    res.json({ message: 'Временно недоступно' });
});
router.post('/signin', (req, res) => {
    res.json({ message: 'Временно недоступно' });
});
exports.default = router;
//# sourceMappingURL=auth.routes.js.map