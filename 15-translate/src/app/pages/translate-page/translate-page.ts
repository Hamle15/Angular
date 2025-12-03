import { Component, computed, inject } from '@angular/core';
import { LanguageSwitcher } from '../../components/language-switcher/language-switcher';
import { LanguageService } from '../../services/language-service';

@Component({
  selector: 'app-translate-page',
  imports: [LanguageSwitcher],
  templateUrl: './translate-page.html',
})
export class TranslatePage {
  transalateService = inject(LanguageService)

  listWithOutDuplicatedLanguages = computed(() => {
    const langs = this.transalateService.languages();

    const unique = langs.filter((item, index) => langs.findIndex(l => l.language === item.language) === index)
    return unique;
  })
}
