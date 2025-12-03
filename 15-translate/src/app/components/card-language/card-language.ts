import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card-language',
  imports: [],
  templateUrl: './card-language.html',
  styleUrl: './card-language.css'
})
export class CardLanguage {
  language = input.required<string>();
  image = input.required<string>();

}
