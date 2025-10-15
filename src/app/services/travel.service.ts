import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TravelService {
  private totalSeats = 52;

  // Function to generate seat layout dynamically
  private generateSeats() {
    const seats = [];
    const rows = [
      'A',
      'B',
      'C',
      'D',
      'E',
      'F',
      'G',
      'H',
      'I',
      'J',
      'K',
      'L',
      'M',
    ];

    let seatCount = 0;
    for (let row of rows) {
      for (let i = 1; i <= 4; i++) {
        if (seatCount < this.totalSeats) {
          seats.push({
            seatNo: `${row}${i}`,
            booked: Math.random() < 0.2, // randomly mark ~20% as booked
          });
          seatCount++;
        }
      }
    }
    return seats;
  }

  getAvailableSeats(from: string, to: string, date: string) {
    // Generate bus layout dynamically
    const seats: any[] = [];
    let seatNumber = 1;

    var seat = [];
    for (let i = 1; i <= 5; i++) {
      seat.push({
        seatNo: `F${i}`,
        booked: Math.random() < 0.2,
      });
    }
    seats.push(seat);

    // Middle rows (rows 2–11: 2 seats – aisle – 3 seats)
    for (let row = 2; row <= 8; row++) {
      // left 2 seats
      let seat = [];
      for (let i = 1; i <= 2; i++) {
        seat.push({
          seatNo: `${row}${i}`,
          booked: Math.random() < 0.2,
        });
      }
      // right 3 seats
      for (let i = 3; i <= 5; i++) {
        seat.push({
          seatNo: `${row}${i}`,
          booked: Math.random() < 0.2,
        });
      }
      seats.push(seat);
    }

    // Back row: 9 seats together
    var seat = [];
    for (let i = 1; i <= 7; i++) {
      seat.push({
        seatNo: `B${i}`,
        booked: Math.random() < 0.2,
      });
    }
    seats.push(seat);
    console.log(seats);
    return of(seats);
  }

  addBooking(bookingData: {
    from: string;
    to: string;
    date: string;
    seats: string[];
  }) {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const newBooking = {
      id: Date.now(),
      ...bookingData,
      status: 'Confirmed',
    };

    bookings.push(newBooking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    return of(newBooking); // simulate async API
  }
}
