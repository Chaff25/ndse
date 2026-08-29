import { Book } from '../interfaces/book.interface';
export declare class BookModel {
    /**
     * @param {Partial<Book>} data
     * @returns {Book}
     */
    static create(data: Partial<Book>): Book;
    /**
     * @param {Omit<Book, 'id' | 'createdAt' | 'updatedAt'>} dto
     * @returns {Book}
     */
    static fromDTO(dto: Omit<Book, 'id' | 'createdAt' | 'updatedAt'>): Book;
}
//# sourceMappingURL=book.model.d.ts.map