import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TravelService } from 'src/app/services/travel.service';

@Component({
  selector: 'app-seat-selection',
  templateUrl: './seat-selection.component.html',
  styleUrls: ['./seat-selection.component.scss'],
})
export class SeatSelectionComponent implements OnInit {
  routeDetails: any;
  seats: string[] = [];
  selectedSeats: string[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private travelService: TravelService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    // this.routeDetails = this.travelService.getRouteById(id);
    this.generateSeats();
  }

  generateSeats() {
    for (let i = 1; i <= 5; i++) {
      for (let j = 1; j <= 8; j++) {
        this.seats.push(`${i}${String.fromCharCode(64 + j)}`);
      }
    }
  }
  toggleSeat(seat: string) {
    if (this.selectedSeats.includes(seat)) {
      this.selectedSeats = this.selectedSeats.filter((s) => s !== seat);
    } else {
      this.selectedSeats.push(seat);
    }
  }

  confirmBooking() {
    this.router.navigate(['/booking-summary'], {
      state: { route: this.routeDetails, seats: this.selectedSeats },
    });
  }
}
