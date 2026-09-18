import { Controller, Get, Query, HttpException, HttpStatus } from '@nestjs/common';
import { GithubService } from './github.service';
import { Observable, catchError, of } from 'rxjs';

@Controller('github')
export class GithubController {
    constructor(private readonly githubService: GithubService) {}

    @Get('search')
    search(@Query('q') query: string): Observable<any> {
        if (!query) {
            throw new HttpException(
                'Параметр q обязателен',
                HttpStatus.BAD_REQUEST
            );
        }

        return this.githubService.searchRepositories(query).pipe(
            catchError(error => {
                throw new HttpException(
                    error.message,
                    HttpStatus.INTERNAL_SERVER_ERROR
                );
            })
        );
    }
}