import { Character } from './../interfaces/character.interfaces';
import { effect, Injectable, signal } from '@angular/core';

function loadFromLocalStorage(): Character[] {
  let characters = localStorage.getItem('characters');
  return characters ? JSON.parse(characters): [];
}

@Injectable({providedIn: 'root'})
export class DragonballService {
  characters = signal<Character[]>(loadFromLocalStorage());

  saveToLocalStorage = effect(() => {
    console.log('Character count', this.characters().length);
    localStorage.setItem('characters', JSON.stringify(this.characters()))
  })

  readCharactersFromLocalStorage = effect(() => {
    let oldItems = localStorage.getItem('characters');
  })

  addCharacter(character: Character) {
    this.characters.update(
      list => [...list, character]
    )
  }
}
