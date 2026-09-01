import { Container } from 'inversify';
import { BooksRepository, MongoBooksRepository } from '../repositories/books.repository';

const container = new Container();

// Регистрация репозитория (используем MongoDB версию)
container.bind(BooksRepository).to(MongoBooksRepository).inSingletonScope();

export { container };