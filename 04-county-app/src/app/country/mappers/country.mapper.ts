import { Country } from "../interfaces/country.interface";
import { RESTCountry } from "../interfaces/rest-countries.interface";

export class CountryMapper {

  static mapRestCountriesToCountry(item: RESTCountry): Country {
    return {
      cca2: item.cca2,
      capital: item.capital.join(','),
      flag: item.flag,
      flagSvg: item.flags.svg,
      name: item.translations['spa'].common ?? 'No Spanish Name',
      population: item.population
    }
  }

  static mapRestCountriesToCountryList(items: RESTCountry[]): Country[] {
    return items.map(this.mapRestCountriesToCountry)
  }
}
