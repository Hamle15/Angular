import { Language } from './../../interfaces/language.interfaces';
import { Component, input, signal } from '@angular/core';
import { CardLanguage } from '../card-language/card-language';

@Component({
  selector: 'app-language-switcher',
  imports: [CardLanguage],
  templateUrl: './language-switcher.html',
  styleUrl: './language-switcher.css'
})
export class LanguageSwitcher {
  firstLanguage = signal('');
  secondLanguage = signal('');
  firstImage = signal('')
  secondImage = signal('');
  selectedTarget = signal<'first' | 'second'>('second');



  languages = input.required<Language[]>();
  showModal = signal(false);

  ngOnInit() {
    console.log(this.languages());
  }

  swap() {
    const temp = this.firstLanguage();
    const temp2 = this.firstImage();
    this.firstLanguage.set(this.secondLanguage());
    this.secondLanguage.set(temp);

    this.firstImage.set(this.secondImage());
    this.secondImage.set(temp2)

  }

  openModal(target: 'first' | 'second') {
    this.selectedTarget.set(target);
    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
  }

  selectLanguage(language: Language) {
    const target = this.selectedTarget();

    if(target == 'first') {
      this.firstLanguage.set(language.language);
      this.firstImage.set(language.imageFlag);
    } else {
      this.secondLanguage.set(language.language);
      this.secondImage.set(language.imageFlag);
    }
    this.showModal.set(false);
  }
}
