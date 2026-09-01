"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const connectDB = async () => {
    try {
        const mongoUrl = process.env.MONGO_URL || 'mongodb://admin:admin123@localhost:27017/delivery?authSource=admin';
        await mongoose_1.default.connect(mongoUrl);
        console.log('✅ MongoDB подключена успешно');
    }
    catch (error) {
        console.error('❌ Ошибка подключения к MongoDB:', error);
        process.exit(1);
    }
};
exports.default = connectDB;
//# sourceMappingURL=db.config.js.map