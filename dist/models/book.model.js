"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookModel = void 0;
class BookModel {
    /**
     * @param {Partial<Book>} data
     * @returns {Book}
     */
    static create(data) {
        return {
            id: data.id || Date.now().toString(),
            title: data.title || '',
            description: data.description || '',
            authors: data.authors || '',
            favorite: data.favorite || 'false',
            fileCover: data.fileCover || '',
            fileName: data.fileName || '',
            fileBook: data.fileBook || '',
            createdAt: data.createdAt || new Date().toISOString(),
            updatedAt: data.updatedAt || new Date().toISOString()
        };
    }
    /**
     * @param {Omit<Book, 'id' | 'createdAt' | 'updatedAt'>} dto
     * @returns {Book}
     */
    static fromDTO(dto) {
        return {
            ...dto,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
    }
}
exports.BookModel = BookModel;
//# sourceMappingURL=book.model.js.map