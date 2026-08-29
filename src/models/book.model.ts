import { Book } from '../interfaces/book.interface';

export class BookModel {
    /**
     * @param {Partial<Book>} data 
     * @returns {Book} 
     */
    static create(data: Partial<Book>): Book {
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
    static fromDTO(dto: Omit<Book, 'id' | 'createdAt' | 'updatedAt'>): Book {
        return {
            ...dto,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
    }
}