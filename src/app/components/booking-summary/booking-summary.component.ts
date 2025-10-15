import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BookingService } from 'src/app/services/booking.service';
import { TravelService } from 'src/app/services/travel.service';

@Component({
  selector: 'app-booking-summary',
  templateUrl: './booking-summary.component.html',
  styleUrls: ['./booking-summary.component.scss'],
})
export class BookingSummaryComponent implements OnInit {
  route: any;
  seats: string[] = [];

  constructor(private router: Router, private travelService: TravelService) {}

  ngOnInit() {
    const nav = history.state;
    this.route = nav.route;
    this.seats = nav.seats;
  }

  confirmBooking() {
    const booking = {
      from: this.route.from,
      to: this.route.to,
      date: this.route.date,
      transport: this.route.transport,
      seats: this.seats,
      total: this.seats.length * this.route.price,
    };
    this.travelService.addBooking(booking);
    alert('Booking Confirmed!');
    this.router.navigate(['/my-bookings']);
  }
}
