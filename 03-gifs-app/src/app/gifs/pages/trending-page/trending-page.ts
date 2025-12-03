import { Component, inject } from '@angular/core';
import { List } from '../../components/items/list/list';
import { GifService } from '../../services/gifs.service';


@Component({
  selector: 'app-trending-page',
  imports: [List],
  templateUrl: './trending-page.html',
})
export default class TrendingPage {
  gifService = inject(GifService)
}
