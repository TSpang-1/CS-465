import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-edit-trip',
  templateUrl: './edit-trip.component.html',
  styleUrl: './edit-trip.component.css'
})
export class EditTrip implements OnInit {

  public editForm!: FormGroup;
  trip!: Trip;
  submitted = false;
  message = '';
  loaded = signal(false);

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private tripDataService: TripDataService
  ) {}

  ngOnInit(): void {

    // Retrieve the selected trip code
    const tripCode = localStorage.getItem('tripCode');

    if (!tripCode) {
      alert('Unable to locate the selected trip.');
      this.router.navigate(['']);
      return;
    }

    console.log('EditTrip::ngOnInit');
    console.log('Trip code: ' + tripCode);

    // Initialize the edit form
    this.editForm = this.formBuilder.group({
      code: [tripCode, Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required],
      description2: ['']
    });

    // Retrieve the existing trip
    this.tripDataService.getTrip(tripCode)
      .subscribe({
        next: (value: Trip[]) => {

          if (!value || value.length === 0) {
            this.message = 'No Trip Retrieved!';
            console.log(this.message);
            return;
          }

          this.trip = value[0];

          // Populate the form with existing trip data
          this.editForm.patchValue({
            ...this.trip,
            start: this.trip.start.slice(0, 10)
          });

          this.message = 'Trip: ' + tripCode + ' retrieved';
          console.log(this.message);

          this.loaded.set(true);
        },
        error: (error) => {
          console.error('Error:', error);
        }
      });
  }

  // Submit the updated trip
  public onSubmit(): void {
    this.submitted = true;

    if (this.loaded() && this.editForm.valid) {
      this.tripDataService.updateTrip(this.editForm.value)
        .subscribe({
          next: (value) => {
            console.log(value);
            this.router.navigate(['']);
          },
          error: (error) => {
            console.error('Error:', error);
          }
        });
    }
  }

  // Access individual form controls
  get f() {
    return this.editForm.controls;
  }
}
