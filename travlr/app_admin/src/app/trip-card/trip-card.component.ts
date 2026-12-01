import { Component, OnInit, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Trip } from '../models/trip';

@Component({
  imports: [],
  selector: 'app-trip-card',
  styleUrl: './trip-card.component.css',
  templateUrl: './trip-card.component.html',
})
export class TripCard implements OnInit {

  @Input('trip') trip!: Trip;

  constructor(private router: Router) {}

  ngOnInit(): void {}

  public editTrip(trip: Trip): void {
    localStorage.setItem('tripCode', trip.code);
    this.router.navigate(['edit-trip']);
  }
}
