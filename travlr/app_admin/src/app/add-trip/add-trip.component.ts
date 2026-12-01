import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-add-trip',
  styleUrl: './add-trip.component.css',
  templateUrl: './add-trip.component.html',
})
export class AddTrip implements OnInit {

  addForm!: FormGroup;
  submitted = false;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private tripService: TripDataService
  ) {}

  ngOnInit(): void {
    this.addForm = this.formBuilder.group({
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required],
      description2: ['']
    });
  }

  public onSubmit(): void {
    this.submitted = true;

    if (this.addForm.valid) {
      this.tripService.addTrip(this.addForm.value)
        .subscribe({
          next: (data) => {
            console.log(data);
            this.router.navigate(['']);
          },
          error: (error) => {
            console.error('Error:', error);
          }
        });
    }
  }

  get f() {
    return this.addForm.controls;
  }
}
