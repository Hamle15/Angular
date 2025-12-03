import { Component, computed, inject, signal } from '@angular/core';
import { List } from '../../components/items/list/list';
import { GifService } from '../../services/gifs.service';
import { Gif } from '../../interfaces/gif.interface';

@Component({
  selector: 'app-search-page',
  imports: [List],
  templateUrl: './search-page.html',
})
export default class SearchPage {

  private gifService = inject(GifService);

  gifs = signal<Gif[]>([]);

  onSearch(query:string) {
    this.gifService.searchGifs(query)
      .subscribe(resp => {
        this.gifs.set(resp)
      })
  }
}
