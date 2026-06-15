import { Component } from '@angular/core';

@Component({
  selector: 'app-counter-app',
  imports: [],
  templateUrl: './counter-app.html',
  styleUrl: './counter-app.css',
})
export class CounterApp {}

// import {Component} from '@angular/core';
// import {bootstrapApplication} from '@angular/platform-browser';

// @Component({
//   selector: 'app-root',
//   template: ` 
//   <h1>{{count}}</h1>
//   <button (click)="Increment()">Increment</button> 
//   <button (click)="Decrement()" [disabled]="count===0">Decrement</button>
//   <button (click)="Reset()">Reset</button>
//   `,
// })
// export class Playground {
//   count=0;
//   Increment(){
//     this.count++;
//   }
//   Decrement(){
//     if(this.count>0){
//     this.count--;
//       }
//   }
//   Reset(){
//     this.count=0;
//   }
// }

// bootstrapApplication(Playground);

