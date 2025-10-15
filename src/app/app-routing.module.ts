import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MyBookingsComponent } from './components/my-bookings/my-bookings.component';
import { HomeComponent } from './components/home/home.component';

const routes: Routes = [
  { path: 'home', component: HomeComponent }, // Default route
  { path: 'bookings', component: MyBookingsComponent },
  { path: '**', redirectTo: 'home' }, // Wildcard route (redirects unknown paths)
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
