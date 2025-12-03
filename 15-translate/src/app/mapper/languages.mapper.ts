
import type { Language } from "../interfaces/language.interfaces";
import type { Root, Root2 } from "../interfaces/transalate.interfaces";

export class LanguageMapper {
  static mapRoot2ToItemLanguage(item: Root2): Language {
    const firstLanguage = Object.values(item.languages)[0] ?? 'Unknown';

    return {
      language: firstLanguage,
      altImage: item.flags.alt,
      imageFlag: item.flags.png
    }
  }

  static mapRoot2ToItemLanguageArray(items: Root): Language[] {
    return items.map(this.mapRoot2ToItemLanguage)
  }
}
