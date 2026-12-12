// import { HttpClient } from '@angular/common/http';
// import { Component, OnInit } from '@angular/core';
// import { FormControl } from '@angular/forms';
// import { IMovieResponse } from 'src/shared/model/movie';
// import { MoviesService } from 'src/shared/service/movies.service';

// @Component({
//   selector: 'app-movies',
//   templateUrl: './movies.component.html',
//   styleUrls: ['./movies.component.css'],
// })
// export class MoviesComponent implements OnInit {
//   moviesArr: IMovieResponse[] = [];

//   constructor(private _http: MoviesService) {}

//   searchBar: FormControl = new FormControl();
//   ngOnInit(): void {
//     this.getSerchMovies();
//   }

//   getSerchMovies() {
//     this.searchBar.valueChanges.subscribe((val: string) => {
//       console.log(val);
//       this.fewtchMoviesData(val);
//     });
//   }

//   fewtchMoviesData(query: string) {
//     this._http.fetchSearchMOvies(query).subscribe({
//       next: (res) => {
//         this.moviesArr = res;
//         console.log(this.moviesArr);
//       },
//     });
//   }
// }

import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, of, switchMap } from 'rxjs';
import { IMovie, IMovieResponse } from 'src/shared/model/movie';
import { MoviesService } from 'src/shared/service/movies.service';

@Component({
  selector: 'app-movies',
  templateUrl: './movies.component.html',
  styleUrls: ['./movies.component.css'],
})
export class MoviesComponent implements OnInit {
  moviesArr: IMovie[] = [];

  movieResponse!: IMovieResponse;

  searchBar: FormControl = new FormControl('');

  constructor(private _http: MoviesService) {}

  ngOnInit(): void {
    this.fetchPopularMovies();
    this.getSearchMovies();
  }

  fetchPopularMovies(): void {
    this._http.fetchPopularMovies().subscribe({
      next: (res: IMovieResponse): void => {
        this.movieResponse = res;
        this.moviesArr = res.results || [];
      },
      error: (err: unknown): void => {
        console.error('Unable to load popular movies:', err);
      },
    });
  }

  getSearchMovies(): void {
    this.searchBar.valueChanges
      .pipe(
        debounceTime(500),
        distinctUntilChanged(),
        switchMap((val: string) => {
          const query = val?.trim();
          return query ? this._http.fetchSearchMOvies(query) : of(null);
        }),
      )
      .subscribe((res: IMovieResponse | null) => {
        if (res) {
          this.movieResponse = res;
          this.moviesArr = res.results || [];
        } else {
          this.moviesArr = [];
        }
      });
  }

  fetchMoviesData(query: string): void {
    this._http.fetchSearchMOvies(query).subscribe({
      next: function (this: MoviesComponent, res: IMovieResponse): void {
        this.movieResponse = res;

        this.moviesArr = res.results;
        console.log('Complete Response:', res);
        console.log('Movies Array:', this.moviesArr);
      }.bind(this),
      error: function (err: unknown): void {
        console.error(err);
      },
    });
  }

  viewMovieDetails(movie: IMovie): void {
    console.log('Selected Movie:', movie);
  }
}
