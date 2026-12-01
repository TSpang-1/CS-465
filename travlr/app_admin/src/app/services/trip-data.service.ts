import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip';

@Injectable({
  providedIn: 'root'
})
export class TripDataService {

  constructor(private http: HttpClient) {}

  private apiBaseUrl = 'http://localhost:3000/api/trips';

  public getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(this.apiBaseUrl);
  }

  public addTrip(formData: Trip): Observable<Trip> {
    return this.http.post<Trip>(this.apiBaseUrl, formData);
  }

  public getTrip(tripCode: string): Observable<Trip[]> {
    return this.http.get<Trip[]>(
      this.apiBaseUrl + '/' + tripCode
    );
  }

  public updateTrip(formData: Trip): Observable<Trip> {
    return this.http.put<Trip>(
      this.apiBaseUrl + '/' + formData.code,
      formData
    );
  }
}
