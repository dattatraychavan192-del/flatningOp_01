import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { of } from 'rxjs';

import { MoviesComponent } from './movies.component';
import { IMovieResponse } from '../../model/movie';
import { MoviesService } from '../../service/movies.service';

describe('MoviesComponent', () => {
  let component: MoviesComponent;
  let fixture: ComponentFixture<MoviesComponent>;
  let moviesService: jasmine.SpyObj<MoviesService>;

  beforeEach(async function (): Promise<void> {
    moviesService = jasmine.createSpyObj<MoviesService>('MoviesService', [
      'fetchSearchMOvies',
    ]);

    await TestBed.configureTestingModule({
      declarations: [MoviesComponent],
      imports: [ReactiveFormsModule],
      providers: [{ provide: MoviesService, useValue: moviesService }],
    }).compileComponents();

    fixture = TestBed.createComponent(MoviesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', function (): void {
    expect(component).toBeTruthy();
  });

  it('should assign movie results from the response object', function (): void {
    const response: IMovieResponse = {
      page: 1,
      results: [
        {
          adult: false,
          backdrop_path: null,
          genre_ids: [],
          id: 1,
          original_language: 'en',
          original_title: 'Example Movie',
          overview: 'Example overview',
          popularity: 1,
          poster_path: null,
          release_date: '2024-01-01',
          softcore: false,
          title: 'Example Movie',
          video: false,
          vote_average: 7,
          vote_count: 1,
        },
      ],
      total_pages: 1,
      total_results: 1,
    };
    moviesService.fetchSearchMOvies.and.returnValue(of(response));

    component.fetchMoviesData('example');

    expect(moviesService.fetchSearchMOvies).toHaveBeenCalledWith('example');
    expect(component.movieResponse).toEqual(response);
    expect(component.moviesArr).toEqual(response.results);
  });
});
