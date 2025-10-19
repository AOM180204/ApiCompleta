import {Component, OnInit} from '@angular/core';
import {Animais} from './animais/animais';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet, Animais
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true
})


export class App {

}
