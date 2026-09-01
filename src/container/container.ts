import { Container } from 'inversify';
import { BooksRepository, InMemoryBooksRepository } from '../repositories/books.repository';

const container = new Container();

container.bind(BooksRepository).to(InMemoryBooksRepository);

export { container };