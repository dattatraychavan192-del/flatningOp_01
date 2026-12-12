import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { environment } from './../../environments/environment';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IMovie, IMovieResponse } from '../model/movie';

@Injectable({
  providedIn: 'root',
})
export class MoviesService {
  private readonly Base_Url = environment.baseUrl;
  private readonly apiKey = environment.apiKey;
  private readonly apiLang = environment.defaultLanguage;

  constructor(private _http: HttpClient) {}

  fetchSearchMOvies(query: string): Observable<IMovieResponse> {
    let searchUrl = `${this.Base_Url}/search/movie`;
    let headers = new HttpHeaders({
      Accept: 'application/json',
    });
    let params = new HttpParams()
      .set('api_key', this.apiKey)
      .set('language', this.apiLang)
      .set('query', query);

    return this._http.get<IMovieResponse>(searchUrl, {
      params,
      headers,
    });
  }

  fetchPopularMovies(): Observable<IMovieResponse> {
    const popularUrl = `${this.Base_Url}/movie/popular`;
    const headers = new HttpHeaders({ Accept: 'application/json' });
    const params = new HttpParams()
      .set('api_key', this.apiKey)
      .set('language', this.apiLang);

    return this._http.get<IMovieResponse>(popularUrl, { params, headers });
  }
}
