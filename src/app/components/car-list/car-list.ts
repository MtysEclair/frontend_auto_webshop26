import { CommonModule } from '@angular/common';
import { Car } from '../../models/car';
import { CarService } from '../../services/car.service';
import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';

@Component({
  selector: 'app-car-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './car-list.html',
  styleUrls: ['./car-list.css']
})
export class CarList implements OnInit {

  cars: Car[] = [];


  constructor(
    private carService: CarService, 
    private cdr: ChangeDetectorRef,
    private zone: NgZone 
  ) {}

  ngOnInit(): void {
    this.carService.getCars().subscribe({
      next: (data) => {
       
        this.zone.run(() => {
          this.cars = data;
          this.cdr.detectChanges();
        });
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}