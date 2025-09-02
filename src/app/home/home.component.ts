import { Component } from '@angular/core';
import { HomeheaderComponent } from '../homeheader/homeheader.component';
import { MatIcon } from '@angular/material/icon';
import { HomeFooterComponent } from '../homefooter/homefooter.component';
import { NgIf } from '@angular/common';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HomeheaderComponent, MatIcon, HomeFooterComponent, NgIf, CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  genresVisible = false;
  countriesVisible = false;
  reviewsVisible = false;
  addedMovies: any[] = [];
  movies = [
    { title: 'The Devil Wears Prada', genres: ['Comedy', 'Drama'], country: 'USA', review: 4, image: '/assets/devil.jpg' },
    { title: 'Whiplash', genres: ['Drama', 'Music'], country: 'USA', review: 5, image: '/assets/whiplash.jpg' },
    { title: 'Mamma Mia', genres: ['Comedy', 'Musical', 'Romance'], country: 'UK', review: 3, image: '/assets/mamma.jpg' },
    { title: 'La La Land', genres: ['Comedy', 'Drama', 'Music'], country: 'USA', review: 4, image: '/assets/lalaland.jpg' },
    { title: 'The Notebook', genres: ['Drama', 'Romance'], country: 'USA', review: 4, image: '/assets/notebook.jpg' },
    { title: 'Before Sunrise', genres: ['Drama', 'Romance'], country: 'USA', review: 5, image: '/assets/before.jpg' },
    { title: 'Barbie', genres: ['Adventure', 'Comedy', 'Fantasy'], country: 'USA', review: 3, image: '/assets/barbie.jpg' },
    { title: 'Grave of the Fireflies', genres: ['Animation', 'Drama', 'War'], country: 'Japan', review: 5, image: '/assets/grave.jpg' },
    { title: 'Parasite', genres: ['Comedy', 'Drama', 'Thriller'], country: 'South Korea', review: 5, image: '/assets/parasite.jpg' },
    { title: 'Spirited Away', genres: ['Animation', 'Adventure', 'Family'], country: 'Japan', review: 5, image: '/assets/spirited.jpg' },
    { title: 'Midnight', genres: ['Drama', 'Thriller'], country: 'South Korea', review: 4, image: '/assets/midnight.jpg' },
    { title: 'Tangerines', genres: ['Drama', 'War'], country: 'Estonia', review: 4, image: '/assets/tangerines.jpg' },
    { title: 'Repentance', genres: ['Drama', 'Fantasy', 'Mystery'], country: 'Georgia', review: 3, image: '/assets/repentance.jpg' },
    { title: 'Immaculate', genres: ['Drama'], country: 'Romania', review: 4, image: '/assets/immaculate.jpg' }
  ];
  uniqueGenres: string[] = [];
  uniqueCountries: string[] = [];
  uniqueReviews: number[] = [1, 2, 3, 4, 5];
  filteredMovies = this.movies;

  constructor(private router: Router) {
    this.extractUniqueGenres();
    this.extractUniqueCountries();
  }

  extractUniqueGenres() {
    const genresSet = new Set<string>();
    this.movies.forEach(movie => {
      movie.genres.forEach(genre => genresSet.add(genre));
    });
    this.uniqueGenres = Array.from(genresSet);
  }

  extractUniqueCountries() {
    const countriesSet = new Set<string>();
    this.movies.forEach(movie => {
      countriesSet.add(movie.country);
    });
    this.uniqueCountries = Array.from(countriesSet);
  }

  showGenres() {
    this.genresVisible = !this.genresVisible;
  }

  showCountries() {
    this.countriesVisible = !this.countriesVisible;
  }

  showReviews() {
    this.reviewsVisible = !this.reviewsVisible;
  }

  filterByGenre(selectedGenre: string) {
    this.filteredMovies = this.movies.filter(movie => movie.genres.includes(selectedGenre));
    this.genresVisible = false; 
  }

  filterByCountry(selectedCountry: string) {
    this.filteredMovies = this.movies.filter(movie => movie.country === selectedCountry);
    this.countriesVisible = false; 
  }

  filterByReview(selectedReview: number) {
    this.filteredMovies = this.movies.filter(movie => movie.review === selectedReview);
    this.reviewsVisible = false; 
  }

  addToMyList(movie: any) {
    if (!this.addedMovies.some(m => m.title === movie.title)) {
      this.addedMovies.push(movie);
    }
  }

  goToMyList() {
    this.router.navigate(['/my-list'], { state: { addedMovies: this.addedMovies } });
  }
}