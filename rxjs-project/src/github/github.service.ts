import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { AxiosResponse } from 'axios';

interface GithubRepository {
    id: number;
    name: string;
    full_name: string;
    description: string;
    html_url: string;
    stargazers_count: number;
    forks_count: number;
    language: string;
    owner: {
        login: string;
        avatar_url: string;
    };
}

interface GithubSearchResponse {
    total_count: number;
    incomplete_results: boolean;
    items: GithubRepository[];
}

@Injectable()
export class GithubService {
    constructor(private readonly httpService: HttpService) {}

    searchRepositories(query: string): Observable<GithubRepository[]> {
        const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}`;
        
        return this.httpService.get<GithubSearchResponse>(url).pipe(
            map((response: AxiosResponse<GithubSearchResponse>) => {
                return response.data.items.map(repo => ({
                    id: repo.id,
                    name: repo.name,
                    full_name: repo.full_name,
                    description: repo.description,
                    html_url: repo.html_url,
                    stargazers_count: repo.stargazers_count,
                    forks_count: repo.forks_count,
                    language: repo.language,
                    owner: {
                        login: repo.owner.login,
                        avatar_url: repo.owner.avatar_url,
                    },
                }));
            }),
            catchError(error => {
                console.error('Ошибка при запросе к GitHub:', error.message);
                throw new Error(`Ошибка GitHub API: ${error.message}`);
            })
        );
    }
}