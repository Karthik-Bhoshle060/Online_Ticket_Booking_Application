import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TravelService } from 'src/app/services/travel.service';

@Component({
  selector: 'app-search-results',
  templateUrl: './search-results.component.html',
  styleUrls: ['./search-results.component.scss'],
})
export class SearchResultsComponent implements OnInit {
  results: any[] = [];
  from!: string;
  to!: string;
  date!: string;

  constructor(private travelService: TravelService, private router: Router) {}

  ngOnInit() {
    const nav = history.state;
    this.from = nav.from;
    this.to = nav.to;
    this.date = nav.date;

    // this.results = this.travelService.searchRoutes(this.from, this.to);
  }

  bookNow(id: number) {
    this.router.navigate(['/seat-selection', id]);
  }
}
