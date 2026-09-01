import { Request, Response, NextFunction } from 'express';
export declare class BooksController {
    getBooks(req: Request, res: Response, next: NextFunction): Promise<void>;
    getBookById(req: Request, res: Response, next: NextFunction): Promise<void>;
    createBook(req: Request, res: Response, next: NextFunction): Promise<void>;
    updateBook(req: Request, res: Response, next: NextFunction): Promise<void>;
    deleteBook(req: Request, res: Response, next: NextFunction): Promise<void>;
}
//# sourceMappingURL=books.controller.d.ts.map