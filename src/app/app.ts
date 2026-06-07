import { Component } from '@angular/core';
import { CarList } from './components/car-list/car-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CarList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}