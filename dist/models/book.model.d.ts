import mongoose, { Document } from 'mongoose';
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
export declare const BookModel: mongoose.Model<IBook, {}, {}, {}, mongoose.Document<unknown, {}, IBook, {}, mongoose.DefaultSchemaOptions> & IBook & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any, IBook>;
//# sourceMappingURL=book.model.d.ts.map