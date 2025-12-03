import { Component, inject  } from '@angular/core';
import { CharacterListComponent } from '../../components/dragonball/character-list/character-list.component.';
import { DragonballCharacterAddComponent } from '../../components/dragonball/dragonball-character-add/dragonball-character-add.component';
import { DragonballService } from '../../services/dragonball.services';

@Component({
  imports: [CharacterListComponent, DragonballCharacterAddComponent],
  templateUrl: './dragonball-super-page.component.html',
  styleUrl: './dragonball-super-page.component.css',
})
export class DragonballSuperPageComponent {
  public dragonballService = inject(DragonballService); // Injeccion de dependecias
}
