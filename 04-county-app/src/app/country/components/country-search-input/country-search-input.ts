import { Component, input, output } from '@angular/core';

@Component({
  selector: 'country-search-input',
  imports: [],
  templateUrl: './country-search-input.html',
})
export class CountrySearchInput {

  placeHolder = input.required<string>();

  // TRANSIMITIR UN EVENTO DESDE EL HIJO HACIA EL PADRE
  value = output<string>();

}
