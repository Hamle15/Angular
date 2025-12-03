import { Component, input } from '@angular/core';
import { ListItems } from '../list-items/list-items';
import { Gif } from 'src/app/gifs/interfaces/gif.interface';

@Component({
  selector: 'gif-app-list',
  imports: [ListItems],
  templateUrl: './list.html',
})
export class List {
  images = input.required<Gif[]>()
}
