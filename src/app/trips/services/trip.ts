import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Trip } from '../models/trip.model';

@Injectable({ providedIn: 'root' })
export class TripService {

  private trips: Trip[] = [
    {
      id: '1',
      name: 'Punta Cana',
      startDate: '2024-07-10',
      endDate: '2024-07-17',
      destination: 'República Dominicana'
    },
    {
      id: '2',
      name: 'Paris',
      startDate: '2024-09-01',
      endDate: '2024-09-05',
      destination: 'França'
    }
  ];

  private tripsSubject = new BehaviorSubject<Trip[]>(this.trips);

  constructor() {}

  getAll(): Observable<Trip[]> {
    return this.tripsSubject.asObservable();
  }

  get(id: string): Observable<Trip> {
    const trip = this.trips.find(t => t.id === id)!;
    return of(trip);
  }

  create(data: Trip): Observable<Trip> {
    const newTrip: Trip = {
      ...data,
      id: (Math.random() * 100000).toFixed(0)
    };

    this.trips.push(newTrip);
    this.tripsSubject.next(this.trips);

    return of(newTrip);
  }

  update(id: string, data: Trip): Observable<Trip> {
    const index = this.trips.findIndex(t => t.id === id);
    this.trips[index] = { ...data, id };
    this.tripsSubject.next(this.trips);

    return of(this.trips[index]);
  }

  delete(id: string): Observable<void> {
    this.trips = this.trips.filter(t => t.id !== id);
    this.tripsSubject.next(this.trips);

    return of(undefined);
  }
}
