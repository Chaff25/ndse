import 'reflect-metadata';
import { container } from './container/container';
import { BooksRepository } from './repositories/books.repository';
import { Book } from './interfaces/book.interface';

async function testContainer() {
    console.log('🧪 Тестирование IoC-контейнера...');
    
    const repo = container.get(BooksRepository);
    
    const testBook: Book = {
        id: 'test-1',
        title: 'Тестовая книга',
        description: 'Книга для тестирования IoC',
        authors: 'Тестовый Автор',
        favorite: 'false',
        fileCover: 'test.jpg',
        fileName: 'test.pdf',
        fileBook: 'uploads/test.pdf',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    
    await repo.createBook(testBook);
    console.log('✅ Книга создана:', testBook.title);
    
    const books = await repo.getBooks();
    console.log('📚 Все книги:', books.length);
    
    const foundBook = await repo.getBook('test-1');
    console.log('📖 Найдена книга:', foundBook?.title);
    
    console.log('✅ Тест завершён успешно!');
}

testContainer().catch(console.error);