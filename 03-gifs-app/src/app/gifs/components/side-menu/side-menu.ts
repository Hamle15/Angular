import { Component } from '@angular/core';
import { SideMenuHeader } from './gifs-side-menu-header/side-menu-header';
import { SideMenuOptions } from './gifs-side-menu-options/side-menu-options';

@Component({
  selector: 'gifs-side-menu',
  imports: [SideMenuHeader, SideMenuOptions],
  templateUrl: './side-menu.html',
})
export class SideMenu { }
