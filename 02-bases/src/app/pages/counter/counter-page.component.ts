import { Component, signal } from "@angular/core";

@Component({
  selector: 'app-counter-page',
  styleUrl: './counter-page.component.css',
  templateUrl:'./counter-page.component.html',
})
export class CounterPageComponent {
  initialValue: number = 10;
  counter = this.initialValue;

  counterSignal = signal(10);

  increaseBy(value: number){
    this.counter += value;
    this.counterSignal.update(current => current + value);
  }



  resetCounter(){
    this.counter = this.initialValue;
    this.counterSignal.set(0);
  }
}
