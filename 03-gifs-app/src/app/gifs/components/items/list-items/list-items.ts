import { Component, input } from '@angular/core';

export interface GalleryImage {
  src: string;
  alt: string;
}


@Component({
  selector: 'gif-app-list-items',
  imports: [],
  templateUrl: './list-items.html',
})
export class ListItems {

  urls = input.required<string>();
}
