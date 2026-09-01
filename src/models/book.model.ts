import mongoose, { Schema, Document } from 'mongoose';

export interface IBook extends Document {
    id: string;
    title: string;
    description: string;
    authors: string;
    favorite: string;
    fileCover: string;
    fileName: string;
    fileBook: string;
    createdAt?: string;
    updatedAt?: string;
}

const BookSchema = new Schema<IBook>({
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    description: { type: String, default: '' },
    authors: { type: String, default: '' },
    favorite: { type: String, default: 'false' },
    fileCover: { type: String, default: '' },
    fileName: { type: String, default: '' },
    fileBook: { type: String, default: '' }
}, {
    timestamps: true
});

export const BookModel = mongoose.model<IBook>('Book', BookSchema);