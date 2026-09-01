import mongoose from 'mongoose';

const connectDB = async (): Promise<void> => {
    try {
        const mongoUrl = process.env.MONGO_URL || 'mongodb://admin:admin123@localhost:27017/delivery?authSource=admin';
        await mongoose.connect(mongoUrl);
        console.log('✅ MongoDB подключена успешно');
    } catch (error) {
        console.error('❌ Ошибка подключения к MongoDB:', error);
        process.exit(1);
    }
};

export default connectDB;