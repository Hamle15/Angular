import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Root } from '../interfaces/transalate.interfaces';
import { LanguageMapper } from '../mapper/languages.mapper';
import { Language } from '../interfaces/language.interfaces';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {

  languages = signal<Language[]>([]);

  private http = inject(HttpClient);

  constructor() {
    this.loadContries();
  }

  loadContries() {
    this.http.get<Root>('https://restcountries.com/v3.1/all',{
      params: {
        fields: ["flags", "languages"]
      }
    }).subscribe((res) => {
      const languages = LanguageMapper.mapRoot2ToItemLanguageArray(res);
      this.languages.set(languages);
      console.log({res});
    })
  }

}
