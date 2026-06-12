import { Component, OnInit } from '@angular/core';
import { TripService } from '../../services/trip';
import { Trip } from '../../models/trip.model';
import { Router } from '@angular/router';

@Component({
  standalone: false,
  selector: 'app-trip-list',
  templateUrl: './trip-list.html',
  styleUrls: ['./trip-list.scss']
})
export class TripListComponent implements OnInit {

  trips: Trip[] = [];

  constructor(
    private tripService: TripService,
    private router: Router
  ) {}

  ngOnInit() {
    this.tripService.getAll().subscribe(trips => {
      this.trips = trips;
    });
  }

  newTrip() {
    this.router.navigate(['/trips/new']);
  }

  edit(id: string) {
    this.router.navigate(['/trips/edit', id]);
  }

  remove(id: string) {
    if (confirm('Eliminar viagem?')) {
      this.tripService.delete(id).subscribe();
    }
  }
}
