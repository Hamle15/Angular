import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RESTCountry } from '../interfaces/rest-countries.interface';
import { CountryMapper } from '../mappers/country.mapper';
import { catchError, delay, map, Observable, throwError } from 'rxjs';
import { Country } from '../interfaces/country.interface';


const API_URL = 'https://restcountries.com/v3.1';

@Injectable({
  providedIn: 'root'
})
export class CountryService {
  // Configurar en el app.config pára permitir el http
  private http = inject(HttpClient);

  searchByCapital(query: string): Observable<Country[]> {
    query = query.toLowerCase();

    return this.http.get<RESTCountry[]>(`${API_URL}/capital/${query}`)
    .pipe(
      map((items) => CountryMapper.mapRestCountriesToCountryList(items)),
      catchError((error) => {
        console.log('Error fetching ', error);
        return throwError(() => new Error('No se pudo obtener capitales con esa query'))

      })
    )
  }

  searchByCountry(query: string): Observable<Country[]> {
    query = query.toLowerCase();

    return this.http.get<RESTCountry[]>(`${API_URL}/name/${query}`)
      .pipe(
        delay(3000),
        map((items) => CountryMapper.mapRestCountriesToCountryList(items)),
        catchError((error) => {
          return throwError(() => new Error('No se encontro ningun pais con ese query'));
        })
      )
  }

}
