import { Routes } from '@angular/router';
import { TripListing } from './trip-listing/trip-listing.component';
import { AddTrip } from './add-trip/add-trip.component';
import { EditTrip } from './edit-trip/edit-trip.component';
import { LoginComponent } from './login/login.component';

export const routes: Routes = [
  { path: 'add-trip', component: AddTrip },
  { path: 'edit-trip', component: EditTrip },
  { path: 'login', component: LoginComponent },
  { path: '', component: TripListing, pathMatch: 'full' }
];
