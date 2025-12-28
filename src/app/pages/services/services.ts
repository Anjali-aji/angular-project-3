import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  constructor(private router: Router) {}

  navigateToService(serviceId: string) {
    this.router.navigate(['/service-detail', serviceId]);
  }
}
