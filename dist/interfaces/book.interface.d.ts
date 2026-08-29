/**
 * @interface Book
 * @property {string} id - Уникальный идентификатор книги
 * @property {string} title - Название книги
 * @property {string} description - Описание книги
 * @property {string} authors - Автор книги
 * @property {string} favorite - Отметка "избранное"
 * @property {string} fileCover - Название файла обложки
 * @property {string} fileName - Название файла книги
 * @property {string} fileBook - Путь к файлу книги
 * @property {string} [createdAt] - Дата создания
 * @property {string} [updatedAt] - Дата обновления
 */
export interface Book {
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
export interface CreateBookDTO {
    title: string;
    description: string;
    authors: string;
    favorite: string;
    fileCover: string;
    fileName: string;
    fileBook: string;
}
export interface UpdateBookDTO {
    title?: string;
    description?: string;
    authors?: string;
    favorite?: string;
    fileCover?: string;
    fileName?: string;
    fileBook?: string;
}
//# sourceMappingURL=book.interface.d.ts.map