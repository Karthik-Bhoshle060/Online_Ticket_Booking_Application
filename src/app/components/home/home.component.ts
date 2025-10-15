import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TravelService } from 'src/app/services/travel.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  bookingForm!: FormGroup;
  seats: any[] = [];
  selectedSeats: string[] = [];

  constructor(private fb: FormBuilder, private travelService: TravelService) {}

  ngOnInit(): void {
    this.bookingForm = this.fb.group({
      from: ['', Validators.required],
      to: ['', Validators.required],
      date: ['', Validators.required],
    });
  }

  search() {
    if (this.bookingForm.valid) {
      const { from, to, date } = this.bookingForm.value;
      this.travelService
        .getAvailableSeats(from, to, date)
        .subscribe((seats: any) => {
          this.seats = seats;
          this.selectedSeats = []; // reset selections on new search
        });
    }
  }

  toggleSeat(seat: any) {
    if (seat.booked) return;
    if (this.selectedSeats.includes(seat.seatNo)) {
      this.selectedSeats = this.selectedSeats.filter((s) => s !== seat.seatNo);
    } else {
      this.selectedSeats.push(seat.seatNo);
    }
  }

  confirmBooking() {
    if (this.selectedSeats.length === 0) {
      alert('Please select at least one seat!');
      return;
    }
    alert(`Booking confirmed for seats: ${this.selectedSeats.join(', ')}`);
  }
}
