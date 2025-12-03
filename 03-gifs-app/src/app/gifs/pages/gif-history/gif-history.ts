import { Component, computed, inject } from '@angular/core';
import { List } from '../../components/items/list/list';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { GifService } from '../../services/gifs.service';

@Component({
  selector: 'app-gif-history',
  imports: [List],
  templateUrl: './gif-history.html',
})
export default class GifHistory {
  // query = inject(ActivatedRoute).params.subscribe((params) =>
  //   params['query']
  // )

  gifService = inject(GifService);

  query = toSignal(
    inject(ActivatedRoute).params.pipe(
      map(params => params['query'])
    )
  )

  gifByKey = computed(() => this.gifService.getHistoryGifs(this.query()));



}
